import Link from 'next/link';
import { loadPrograms } from '@/lib/programs';

export default async function ProgramDetail({ params }: { params: { id: string } }) {
  const programs = await loadPrograms();
  const program = programs.find((item) => item.id === params.id);

  if (!program) {
    return (
      <section>
        <p>対象の制度が見つかりませんでした。</p>
        <Link href="/">一覧へ戻る</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>{program.systemName}</h1>
      <dl className="detailGrid">
        <dt>制度名</dt>
        <dd>{program.systemName}</dd>

        <dt>区分</dt>
        <dd>{program.category}</dd>

        <dt>地域</dt>
        <dd>{program.area}</dd>

        <dt>受付開始</dt>
        <dd>{program.startDate}</dd>

        <dt>締切</dt>
        <dd>{program.deadline}</dd>

        <dt>必着？</dt>
        <dd>{program.mustArrive}</dd>

        <dt>事業期限</dt>
        <dd>{program.projectDeadline}</dd>

        <dt>報告期限</dt>
        <dd>{program.reportDeadline}</dd>

        <dt>何の助成？</dt>
        <dd>{program.supportType}</dd>

        <dt>URL</dt>
        <dd>
          {program.url ? (
            <a href={program.url} target="_blank" rel="noreferrer">
              {program.url}
            </a>
          ) : (
            '-'
          )}
        </dd>
      </dl>

      <Link href="/">← 一覧に戻る</Link>
    </section>
  );
}
