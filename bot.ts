import { Client, GatewayIntentBits } from "npm:discord.js@14.15.1";
import { allCharacters } from "./characters.ts";

// 環境変数
const TOKEN = Deno.env.get("TOKEN")!;
const CHANNEL_ID = Deno.env.get("CHANNEL_ID")!;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// 重複なしランダム関数
function getRandomNoDup(array: string[], count: number): string[] {
  const copy = [...array];
  const result: string[] = [];
  for (let i = 0; i < count && copy.length > 0; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    result.push(copy[idx]);
    copy.splice(idx, 1);
  }
  return result;
}

client.once("ready", () => {
  console.log(`Logged in as ${client.user?.tag}!`);
});

// テスト用: 5秒ごとにチャンネルにメッセージ送信
setInterval(async () => {
  const channel = await client.channels.fetch(CHANNEL_ID);
  if (channel?.isTextBased()) {
    // ランダムに1キャラ選択
    const all = [...allCharacters.アタッカー, ...allCharacters.ガンナー, ...allCharacters.タンク, ...allCharacters.スプリンター];
    const pick = getRandomNoDup(all, 1)[0];
    channel.send(`🎲 ランダムキャラ: ${pick}`);
  }
}, 5000);

// Bot ログイン
client.login(TOKEN);

// Webサーバー（Pingでスリープ防止）
import { serve } from "https://deno.land/std@0.201.0/http/server.ts";
serve((_req) => new Response("Bot is running"), { port: 8000 });
