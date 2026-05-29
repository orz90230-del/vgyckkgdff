import { LockKeyhole, Send } from "lucide-react"

export default function Page() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a] px-6">
      {/* Background glow effect */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8 text-center">
        {/* Lock icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <LockKeyhole className="h-10 w-10 text-white/80" />
        </div>

        {/* Main text */}
        <div className="space-y-4">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-white">
            Сайт закрыт
          </h1>
          <p className="text-pretty text-lg text-neutral-400">
            Доступ к сайту временно ограничен
          </p>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Restore access section */}
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Восстановить доступ
          </p>

          {/* Telegram button */}
          <a
            href="https://t.me/orixman"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-[#0088cc] px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-[#0099dd] hover:shadow-[0_0_30px_rgba(0,136,204,0.5)]"
          >
            <Send className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            <span>Написать в Telegram</span>
          </a>

          {/* Username */}
          <p className="text-lg font-medium text-white/90">
            @orixman
          </p>
        </div>

        {/* Footer note */}
        <p className="mt-4 text-xs text-neutral-600">
          Нажмите на кнопку выше для связи
        </p>
      </div>
    </main>
  )
}
