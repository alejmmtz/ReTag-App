import { Suspense } from 'react';

import ProfileView from '../../../../components/profile/profile-view';
import ProfileSkeleton from '../../../../components/profile/profile-skeleton';

type Props = {
  params: Promise<{ id: string }>;
};

async function ProfileById({ params }: Props) {
  const { id } = await params;

  return <ProfileView userId={id} />;
}

export default function ProfilePage({ params }: Props) {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <ProfileById params={params} />
    </Suspense>
  );
}
