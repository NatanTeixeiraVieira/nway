import PageEditor from './_components/page-editor';

type Params = {
  params: Promise<{ id: string }>;
};

export default async function PagesEditorPage({ params }: Params) {
  const { id } = await params;

  return (
    <div className="h-screen">
      <PageEditor />
    </div>
  );
}
