const findBestTableCombination = (
  tables,
  guestCount
) => {
  let bestCombination = null;
  let minimumWaste =
    Number.MAX_SAFE_INTEGER;

  const n = tables.length;

  const dfs = (
    index,
    selected,
    seats
  ) => {
    if (seats >= guestCount) {
      const waste =
        seats - guestCount;

      if (
        waste < minimumWaste
      ) {
        minimumWaste = waste;
        bestCombination = [
          ...selected,
        ];
      } else if (
        waste ===
          minimumWaste &&
        bestCombination &&
        selected.length <
          bestCombination.length
      ) {
        bestCombination = [
          ...selected,
        ];
      }

      return;
    }

    if (index >= n) {
      return;
    }

    selected.push(
      tables[index]
    );

    dfs(
      index + 1,
      selected,
      seats +
        tables[index].capacity
    );

    selected.pop();

    dfs(
      index + 1,
      selected,
      seats
    );
  };

  dfs(0, [], 0);

  return bestCombination;
};

module.exports =
  findBestTableCombination;