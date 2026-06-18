async function getSharedNote(
  token: string
) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/share/${token}`,
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function SharePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const data =
    await getSharedNote(token);

  if (!data.success) {
    return (
      <div className="max-w-2xl mx-auto py-10">
        <h1 className="text-2xl font-bold text-red-500">
          {data.message}
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-4">
        {data.note.title}
      </h1>

      <div className="border rounded-lg p-6">
        <p>{data.note.content}</p>
      </div>

      <div className="mt-6 text-sm text-gray-500">
        Views: {data.shareInfo.viewCount}
      </div>
    </div>
  );
}