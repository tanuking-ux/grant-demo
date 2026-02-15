import Link from 'next/link';
import { daysUntil, loadPrograms, sortByNearestDeadline } from '@/lib/programs';

type Props = {
  searchParams?: {
    q?: string;
  };
};

export default async function Home({ searchParams }: Props) {
  const keyword = searchParams?.q?.trim() ?? '';
  const programs = sortByNearestDeadline(await loadPrograms());

  const filtered = programs.filter((program) =>
    keyword ? program.systemName.toLowerCase().includes(keyword.toLowerCase()) : true
  );

  return (
    <section>
      <h1>助成金一覧</h1>
      <form className="toolbar" method="get">
        <label htmlFor="q">制度名検索</label>
        <input id="q" name="q" placeholder="キーワードを入力" defaultValue={keyword} />
        <button type="submit">検索</button>
        <span className="sortLabel">並び順: 締切が近い順</span>
      </form>

      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>制度名</th>
              <th>区分</th>
              <th>地域</th>
              <th>受付開始</th>
              <th>締切</th>
              <th>必着？</th>
              <th>事業期限</th>
              <th>報告期限</th>
              <th>何の助成？</th>
              <th>URL</th>
              <th>締切まで</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((program) => {
              const remain = daysUntil(program.deadline);

              return (
                <tr key={program.id}>
                  <td>
                    <Link href={`/programs/${program.id}`}>{program.systemName}</Link>
                  </td>
                  <td>{program.category}</td>
                  <td>{program.area}</td>
                  <td>{program.startDate}</td>
                  <td>{program.deadline}</td>
                  <td>{program.mustArrive}</td>
                  <td>{program.projectDeadline}</td>
                  <td>{program.reportDeadline}</td>
                  <td>{program.supportType}</td>
                  <td>
                    {program.url ? (
                      <a href={program.url} target="_blank" rel="noreferrer">
                        リンク
                      </a>
                    ) : null}
                  </td>
                  <td>{remain === null ? '' : `あと${remain}日`}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 ? <p>条件に一致する制度がありません。</p> : null}
    </section>
  );
}
