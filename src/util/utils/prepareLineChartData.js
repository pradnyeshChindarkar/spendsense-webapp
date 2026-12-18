export const prepareLineChartData = (transactions) => {
  const groupedData = transactions.reduce((acc, transaction) => {
    const date = transaction.date;

    if (!acc[date]) {
      const dateObj = new Date(date);
      const day = dateObj.getDate();

      const getOrdinal = (n) => {
        if (n > 3 && n < 21) return `${n}th`;

        switch (n % 10) {
          case 1: return `${n}st`;
          case 2: return `${n}nd`;
          case 3: return `${n}rd`;
          default: return `${n}th`;
        }
      };

      acc[date] = {
        date,
        totalAmount: 0,
        items: [],
        month: `${getOrdinal(day)} ${dateObj.toLocaleString("en-US", {
          month: "short"
        })}`
      };
    }

    acc[date].totalAmount += Number(transaction.amount);
    acc[date].items.push(transaction);

    return acc;
  }, {});

  return Object.values(groupedData).sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
};