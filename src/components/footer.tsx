export function Footer() {
  return (
    <>
      <a href={`${Homepage}/blob/main/LICENSE`} target="_blank">MIT LICENSE</a>
      <span>
        <span>More from Sim4ai — </span>
        <a href="https://sim4ai.com" target="_blank">Sim4ai.com — evergreen tutorials</a>
        <span> · </span>
        <a href="https://deck.sim4ai.com" target="_blank">Deck — curated summaries + daily briefings</a>
        <span> · </span>
        <a href="https://news.sim4ai.com" target="_blank">News — dated digest archive</a>
        <span> (NewsNow is the live firehose; News is the kept archive)</span>
      </span>
      <span>
        <span>NewsNow © 2024 By </span>
        <a href={Author.url} target="_blank">
          {Author.name}
        </a>
      </span>
    </>
  )
}
