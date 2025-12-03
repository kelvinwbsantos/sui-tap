"use client";

import { useState } from "react";
import { useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";

interface TransferProps {
  address: string;
}

export function TransferSection({ address }: TransferProps) {
  const [loading, setLoading] = useState(false);
  const [digest, setDigest] = useState<string | null>(null);
  
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleTransfer = () => {
    setLoading(true);
    setDigest(null);

    const tx = new Transaction();
    const [coin] = tx.splitCoins(tx.gas, [10000000]); 
    tx.transferObjects([coin], tx.pure.address(address));

    signAndExecute(
      { transaction: tx },
      {
        onSuccess: (result) => {
          setDigest(result.digest);
          setLoading(false);
        },
        onError: (err) => {
          alert("Erro: " + err.message);
          setLoading(false);
        },
      }
    );
  };

  const handleClose = () => {
    setDigest(null);
  };

  return (
    <div className="w-full">
      <button
        onClick={handleTransfer}
        disabled={loading}
        className="w-full flex items-center justify-center py-4 px-4 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
      >
        {loading ? (
          <span>Processando...</span>
        ) : (
          <span>🔁 Testar Transação (Enviar)</span>
        )}
      </button>

      {digest && (
        <div className="relative mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm animate-fade-in">

          <button
            onClick={handleClose}
            className="absolute top-2 right-2 p-1 text-green-600 hover:text-green-800 hover:bg-green-100 rounded-full transition-colors"
            aria-label="Fechar mensagem"
            title="Fechar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <p className="font-bold pr-8">✅ Transação Enviada!</p>
          <a
            href={`https://suiscan.xyz/devnet/tx/${digest}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 underline mt-1 block hover:text-green-800 text-xs break-all pr-8"
          >
            Ver no Explorer: {digest.slice(0, 10)}...
          </a>
        </div>
      )}
    </div>
  );
}