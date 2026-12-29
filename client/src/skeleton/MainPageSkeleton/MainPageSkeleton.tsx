import { useRecoilValue } from 'recoil'
import { userRoleSelector } from '../../state/userState'
import { MemberHomeSkeleton } from './MemberHomeSkeleton'
import { TrainerHomeSkeleton } from './TrainerHomeSkeleton'

const MainPageSkeleton = () => {
  const role = useRecoilValue(userRoleSelector)

  if (!role) return null

  return role === 'trainer' ? <TrainerHomeSkeleton /> : <MemberHomeSkeleton />
}

export default MainPageSkeleton
