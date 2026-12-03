import Counter from "@/app/components/Counter";

export default function CountPage() {
  return (
    <>
      <h1>Counters</h1>
      <Counter step={1} color="seagreen" />
      <Counter step={2} color="royalblue" />
    </>
  );
}