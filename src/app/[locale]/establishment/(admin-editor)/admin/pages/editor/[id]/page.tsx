import PageEditor from './_components/page-editor';

export type PagesEditorPageParams = { id: string };

type Params = {
  params: Promise<PagesEditorPageParams>;
};

export default async function PagesEditorPage({ params }: Params) {
  const { id } = await params;

  return (
    <div className="h-screen">
      <PageEditor />
    </div>
  );
}
