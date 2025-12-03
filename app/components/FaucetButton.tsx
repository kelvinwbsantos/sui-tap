"use client";

import { useState } from "react";
import { getFaucetHost, requestSuiFromFaucetV2 } from "@mysten/sui/faucet";

interface FaucetProps {
  address: string;
  onSuccess?: () => void;
}

type NetworkType = "devnet" | "testnet";

export function FaucetButton({ address, onSuccess }: FaucetProps) {
  const [loading, setLoading] = useState(false);
  const [network, setNetwork] = useState<NetworkType>("devnet");

  const handleRequest = async () => {
    setLoading(true);
    try {
      const host = getFaucetHost(network);
      
      await requestSuiFromFaucetV2({
        host: host,
        recipient: address,
      });
      
      alert(`Sucesso! Enviado para ${network.toUpperCase()}. Aguarde o saldo atualizar.`);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error(error);
      alert(`Erro no Faucet da ${network}. Tente mais tarde.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex gap-2 w-full">
        
        <div className="relative">
          <select
            value={network}
            onChange={(e) => setNetwork(e.target.value as NetworkType)}
            disabled={loading}
            className="h-full px-4 py-3 bg-gray-100 border border-gray-200 text-gray-700 font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer appearance-none"
          >
            <option value="devnet">Devnet</option>
            <option value="testnet">Testnet</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
            </svg>
          </div>
        </div>

        <button
          onClick={handleRequest}
          disabled={loading}
          className="flex-1 flex items-center justify-center py-3 px-4 rounded-xl font-bold text-white bg-emerald-500 hover:bg-emerald-600 transition-all disabled:opacity-50 shadow-sm active:scale-95"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
              Enviando...
            </span>
          ) : (
            `💰 Gas (${network === 'devnet' ? 'Dev' : 'Test'})`
          )}
        </button>
      </div>
      
      <p className="text-[10px] text-gray-400 text-center">
        Certifique-se de que sua carteira também está na rede {network}.
      </p>
    </div>
  );
}