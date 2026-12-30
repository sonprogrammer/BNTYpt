import { lazy, Suspense, useState } from 'react'
import { useRecoilValue } from 'recoil'

import { useGetUserPtCount } from '../../hooks/useGetUserPtCount'
import { MainPageSkeleton } from '../../skeleton'
import { userState } from '../../state/userState'
import { MemberHome } from './MemberHome'
import { TrainerHome } from './TrainerHome'

const AddMemeberComponent = lazy(() => import('./AddMemeberComponent'))
const QrcodeComponent = lazy(() => import('../../components/QrcodeComponent').then(module => ({ default: module.QrcodeComponent })))

const MainPage = () => {
  const [addMemeber, setAddMember] = useState<boolean>(false)
  const user = useRecoilValue(userState)

  const { data, isPending } = useGetUserPtCount(user?.objectId, user?.role === 'member')

  return (
    <Suspense fallback={<MainPageSkeleton />}>
      {user.role === 'trainer' ? (
        <>
          <TrainerHome
            name={user.name}
            qrCode={<QrcodeComponent role={user.role} />}
            isPtSheetOpen={addMemeber}
            onAddPt={() => setAddMember(true)}
          />
          {addMemeber && (
            <Suspense fallback={null}>
              <AddMemeberComponent closeModal={() => setAddMember(false)} />
            </Suspense>
          )}
        </>
      ) : (
        <MemberHome
          name={user.name}
          count={data?.data}
          isPending={isPending}
          scanner={<QrcodeComponent role={user.role} />}
        />
      )}
    </Suspense>
  )
}

export default MainPage
