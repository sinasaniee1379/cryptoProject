import { Column } from "@/types";
import { createColumnHelper } from "@tanstack/react-table";

const useGetCryptoColumns = () => {
  const columnHelper = createColumnHelper<Column>();
  return [
    columnHelper.accessor("cryptoName", {
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor((row) => row.symbol, {
      id: "symbol",
      cell: (info) => <i>{info.getValue()}</i>,
      header: () => <span>Last Name</span>,
    }),
    columnHelper.accessor("pice", {
      header: () => "price",
      cell: (info) => info.renderValue(),
    }),
    columnHelper.accessor("marketCap", {
      header: () => <span>Market Cap</span>,
    }),
    columnHelper.accessor("volume", {
      header: "Volume",
    }),
  ];
};

export default useGetCryptoColumns;
