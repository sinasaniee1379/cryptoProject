import crp from "@/services";
import { useQuery } from "@tanstack/react-query";
import { CRYPTO_LIST } from "./const";

const getCryptoList = async () => {
  const response = await crp.get(CRYPTO_LIST);
  return response.data;
};

export const useCryptoListQuery = () => {
  return useQuery({
    queryKey: [CRYPTO_LIST],
    queryFn: getCryptoList,
  });
};
