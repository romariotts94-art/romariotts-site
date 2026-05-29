import { assistantQuickQuestions, services, siteConfig } from "@/lib/site";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function buildFallbackReply(userMessage: string) {
  const lower = userMessage.toLowerCase();

  if (/(стоим|цен|бюджет|прайс)/.test(lower)) {
    return "Стоимость зависит от формата съёмки, даты, длительности, города и того, нужен ли пакет фото + видео. Напишите дату, город и тип съёмки, и мы подготовим для вас точное предложение.";
  }

  if (/(дат|свобод|когда|бронь|забронировать)/.test(lower)) {
    return "Чтобы проверить свободную дату, напишите день съёмки, город и формат проекта. Я передам запрос в студию, и вам быстро ответят по доступности и возможному пакету услуг.";
  }

  if (/(свад|венчан|крещ)/.test(lower)) {
    return "Romariotts Studio снимает свадьбы, венчания и крещения с акцентом на атмосферу, живые эмоции и дорогую визуальную подачу. Можно заказать и фото, и видео в одном стиле.";
  }

  if (/(бренд|реклам|корпорат|коммер|бизнес|контент)/.test(lower)) {
    return "Для брендов и компаний студия снимает рекламные ролики, корпоративные видео, интервью, product-визуал и короткий контент для соцсетей. Если расскажете о задаче и где будет использоваться материал, я подскажу подходящий формат.";
  }

  if (/(контакт|телеграм|инст|вк|max|мах|почта)/.test(lower)) {
    return `Связаться со студией можно через форму на сайте, email ${siteConfig.email} и соцсети. Если удобно, оставьте здесь имя и контакт — я передам сообщение напрямую.`;
  }

  return "Я могу помочь с вопросами по свадебной и семейной съёмке, корпоративным и рекламным проектам, свободным датам и формату работы. Напишите, что именно вы хотите снять, в каком городе и на какую дату.";
}

function extractResponseText(data: any): string | undefined {
  if (typeof data?.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }

  const parts = Array.isArray(data?.output)
    ? data.output.flatMap((item: any) =>
        Array.isArray(item?.content)
          ? item.content
              .filter((entry: any) => typeof entry?.text === "string")
              .map((entry: any) => entry.text)
          : []
      )
    : [];

  const joined = parts.join("\n").trim();
  return joined || undefined;
}

export async function generateAssistantReply(messages: ChatMessage[]) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  const model = process.env.OPENAI_MODEL?.trim();
  const lastUserMessage = messages.filter((msg) => msg.role === "user").at(-1)?.content ?? "";

  if (!apiKey || !model) {
    return buildFallbackReply(lastUserMessage);
  }

  const systemPrompt = [
    `Ты — сайт-ассистент студии ${siteConfig.name}.`,
    "Отвечай только на темы студии: фото- и видеосъёмка, форматы услуг, этапы работы, заявки, свободные даты, контакты.",
    "Пиши коротко, по-русски, дружелюбно и продающе.",
    "Не выдумывай точные цены, если их нет. Вместо этого проси дату, город, формат съёмки и желаемый объём работ.",
    `Доступные направления: ${services.map((service) => service.title).join(", ")}.`,
    `Примеры частых вопросов: ${assistantQuickQuestions.join(" | ")}.`,
    `Контакты студии: ${siteConfig.email}, ${siteConfig.phone}.`
  ].join(" ");

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: "system",
          content: [{ type: "input_text", text: systemPrompt }]
        },
        ...messages.slice(-10).map((message) => ({
          role: message.role,
          content: [{ type: "input_text", text: message.content }]
        }))
      ]
    })
  });

  if (!response.ok) {
    return buildFallbackReply(lastUserMessage);
  }

  const data = await response.json();
  return extractResponseText(data) ?? buildFallbackReply(lastUserMessage);
}
