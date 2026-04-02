export function getNext7Days() {
  const dates = [];

  for (let i = 1; i <= 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);

    dates.push(
      d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short"
      })
    );
  }

  return dates;
}