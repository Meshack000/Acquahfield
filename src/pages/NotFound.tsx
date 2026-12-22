import PageHeader from "@/components/ui/pageheader";
import Button from "@/components/ui/buttons";

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="Page not found" text="The page you were looking for may have moved or does not exist." />
      <div className="px-5 py-20 text-center">
        <Button to="/" variant="accent">Return home</Button>
      </div>
    </>
  );
}
