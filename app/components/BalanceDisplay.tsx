"use client";

import { useSuiClientQuery } from "@mysten/dapp-kit";

interface BalanceProps {
  address: string;
}

export function BalanceDisplay({ address }: BalanceProps) {
  const { data, isPending, error } = useSuiClientQuery(
    "getBalance",
    { owner: address },
    { refetchInterval: 2000 } 
  );

  const formatBalance = (balance: string | undefined) => {
    if (!balance) return "0";
    return (parseInt(balance) / 1_000_000_000).toFixed(2);
  };

  if (isPending) return <div className="text-gray-400">Carregando saldo...</div>;
  if (error) return <div className="text-red-400 text-sm">Erro ao carregar saldo</div>;

  return (
    <div className="mb-6 text-center animate-fade-in">
      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
        Seu Saldo Total
      </p>
      <div className="text-5xl font-black text-blue-600 mt-2">
        {formatBalance(data?.totalBalance)} 
        <span className="text-xl text-gray-400 ml-2 font-medium">SUI</span>
      </div>
    </div>
  );
}