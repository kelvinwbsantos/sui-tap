"use client";

import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { BalanceDisplay } from "./components/BalanceDisplay";
import { FaucetButton } from "./components/FaucetButton";
import { TransferSection } from "./components/TransferSection";


export default function Home() {
  const account = useCurrentAccount();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-background">
      <main className="w-full max-w-xl flex flex-col items-center p-8 bg-white shadow-xl rounded-2xl">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center gap-2">
            SuiTAP
          </h1>

          <h2 className="text-gray-500 font-medium text-sm max-w-md mx-auto">
            FAUCET + TESTER DE TRANSAÇÕES PARA SUI
          </h2>
          <h2 className="text-gray-500 font-medium text-sm max-w-md mx-auto">
            Este aplicativo usa o Dapp Kit da Mysten Labs para interagir com a blockchain Sui. Usa a faucet oficial e permite testar transações simples para o mesmo endereço conectado.
          </h2>
        </div>

        {account && <BalanceDisplay address={account.address} />}

        <div className="mb-6">
          <ConnectButton
            connectText="Conectar Carteira"
            className="!bg-indigo-600 hover:!bg-indigo-700 !text-white !rounded-xl !font-bold !py-3"
          />
        </div>

        {account && (
          <div className="flex flex-col gap-4 w-full">
            <FaucetButton address={account.address} />
            <TransferSection address={account.address} />
          </div>
        )}
      </main>
    </div>
  );
}