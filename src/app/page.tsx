import ShareWidget from "@/components/ShareWidget";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      {/* Helper text to explain the prototype */}
      <div className="mb-8 text-center max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Google Drive UX Prototype
        </h1>
        <p className="text-gray-600">
          Try clicking <b>"Copy link"</b> while the access is set to{" "}
          <b>Restricted</b>.
        </p>
      </div>

      {/* The Widget */}
      <ShareWidget />
    </div>
  );
}
