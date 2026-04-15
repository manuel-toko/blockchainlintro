interface ChapterHeaderProps {
  title: string
  summary: string
  presentationMode: boolean
}

export function ChapterHeader({ title, summary, presentationMode }: ChapterHeaderProps) {
  return (
    <div className="max-w-5xl">
      <h2
        className={[
          'text-white tracking-[0.012em] leading-[1.02] font-extrabold',
          presentationMode ? 'text-[3.9rem] sm:text-[5rem]' : 'text-[3.35rem] sm:text-[4.35rem]',
        ].join(' ')}
      >
        {title.toUpperCase()}
      </h2>
      <p className="mt-6 max-w-4xl text-[1.2rem] leading-9 text-[#c7c7cd] sm:text-[1.35rem] sm:leading-10">
        {summary}
      </p>
    </div>
  )
}
