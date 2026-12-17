import { engine } from '../../lib/engine.mjs';

export async function getStaticPaths() {
  const { chunks } = await engine();
  return chunks.map(ch => ({ params: { name: ch.name, hash: ch.hash }, props: { code: ch.code } }));
}

export async function GET({ props }) {
  return new Response(props.code, { headers: { 'Content-Type': 'text/javascript; charset=utf-8' } });
}
