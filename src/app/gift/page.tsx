import { GiftGate } from '@/components/gift/GiftGate';

export default function GiftPage() {
  const recipientUid=process.env.GIFT_RECIPIENT_UID??'';
  const configured=Boolean(recipientUid&&process.env.GIFT_STORAGE_VERIFIED==='true');
  const allowDemo=!configured&&(process.env.NODE_ENV==='development'||process.env.GIFT_ALLOW_PUBLIC_DEMO==='true');
  return <GiftGate recipientUid={recipientUid} configured={configured} allowDemo={allowDemo}/>;
}
