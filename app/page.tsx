import ListTask from "@/app/task-list";

export default function Home() {
  return (
    <div className="flex flex-col items-center mx-5" data-theme="light">
      <h1 className="text-3xl font-bold underline">To Do App</h1>
      <ListTask />
    </div>
  );
}
