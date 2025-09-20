"use client";
import { useCryptoListQuery } from "@/api";

const Table = () => {
  const { data } = useCryptoListQuery();
  console.log({ data });
  return <div>Table</div>;
};

export default Table;
