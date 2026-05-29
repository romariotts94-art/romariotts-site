import { StudioInbox } from "@/components/chat/studio-inbox";

export const metadata = {
  title: "Studio Inbox"
};

export default function StudioInboxPage() {
  return (
    <main className="min-h-screen bg-canvas pt-32 pb-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-10">
        <StudioInbox />
      </div>
    </main>
  );
}
