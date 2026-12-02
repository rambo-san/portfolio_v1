import { GiftExperience } from '@/components/gift/GiftExperience';
import { GiftGate } from '@/components/gift/GiftGate';
import { giftContent } from '@/components/gift/content';

export default function GiftPage() {
  const recipientUid=process.env.GIFT_RECIPIENT_UID??'';
  const configured=Boolean(recipientUid&&process.env.GIFT_STORAGE_VERIFIED==='true');
  if(configured)return <GiftGate recipientUid={recipientUid} configured={configured} allowDemo={false}/>;
  return <GiftExperience content={giftContent}/>;
}
