import { Container } from "@/components/ui/container";

export default function PrivacyPage() {
  return (
    <main className="py-28">
      <Container className="max-w-4xl">
        <p className="text-xs uppercase tracking-[0.35em] text-white/40">
          Privacy policy
        </p>

        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-white md:text-6xl">
          Политика конфиденциальности
        </h1>

        <div className="mt-12 space-y-10 text-base leading-8 text-white/70">
          <section>
            <h2 className="text-2xl font-semibold text-white">
              1. Общие положения
            </h2>

            <p className="mt-4">
              Настоящая политика обработки персональных данных действует в отношении всей информации,
              которую сайт может получить о пользователе при использовании сайта, формы заявки,
              мессенджеров и иных сервисов связи.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              2. Какие данные могут собираться
            </h2>

            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Имя</li>
              <li>Телефон</li>
              <li>Email</li>
              <li>Данные, отправленные через форму заявки</li>
              <li>Техническая информация браузера и cookies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              3. Цели обработки данных
            </h2>

            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Связь с пользователем</li>
              <li>Обработка заявок</li>
              <li>Предоставление услуг</li>
              <li>Улучшение качества работы сайта</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              4. Cookies и аналитика
            </h2>

            <p className="mt-4">
              Сайт может использовать cookies, системы аналитики и сторонние сервисы для улучшения
              пользовательского опыта и анализа посещаемости.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              5. Передача данных третьим лицам
            </h2>

            <p className="mt-4">
              Данные могут передаваться через сторонние сервисы связи и платформы,
              включая мессенджеры и почтовые сервисы, исключительно для обработки обращений пользователей.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white">
              6. Контакты
            </h2>

            <p className="mt-4">
              По вопросам обработки персональных данных пользователь может связаться через контакты,
              указанные на сайте.
            </p>
          </section>
        </div>
      </Container>
    </main>
  );
}
