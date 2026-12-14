import { NextResponse } from 'next/server';

// Endereço público estável (/download), com o instalador Windows aprovado.
// Fixamos a versão de propósito: releases mais recentes não mudam este destino.
const WINDOWS_INSTALLER_URL =
  'https://github.com/JoelSantos-JS/Soaken/releases/download/v0.1.33/Soaken-Setup-0.1.33.exe';

export async function GET() {
  return NextResponse.redirect(WINDOWS_INSTALLER_URL, {
    status: 307,
    headers: { 'Cache-Control': 'no-store' },
  });
}
