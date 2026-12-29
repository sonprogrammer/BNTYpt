import { useState } from 'react'
import toast from 'react-hot-toast'
import { useGetMemberByT } from '../../hooks/useGetMemberByT';
import { useAddPtCount } from '../../hooks/useAddPtCount';
import { Button } from '../../components/ui/Button';
import { Field } from '../../components/ui/Field';
import { Sheet } from '../../components/ui/Sheet';


interface AddMemeberComponentProps {
  closeModal: () => void;
}


const AddMemeberComponent = ({ closeModal }: AddMemeberComponentProps) => {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const [ptCount, setPtCount] = useState<number>(0);


  const { data, isPending } =useGetMemberByT()
  const { mutate: addPtCount, isPending: isSaving} = useAddPtCount()

  const chatRooms = data?.chatRooms ?? []

  const currentMemberId = selectedMember ?? chatRooms[0]?.memberId ?? ''

  const handleSavePtCount = async () => {
    if(!currentMemberId || ptCount <= 0){
      toast.error('회원과 추가할 PT 횟수를 확인해 주세요.')
      return
    }
    addPtCount({memberId: currentMemberId, ptCount},{
      onSuccess: () => {
        toast.success(`PT 횟수를 ${ptCount}회 추가했어요.`)
        closeModal()
      },
      onError: (error) => {
        console.error(error)
        toast.error('PT 횟수를 추가하지 못했어요.')
      }
      
    })
    
  };

  return (
    <Sheet
      open
      title="PT 횟수 추가"
      onClose={closeModal}
      actions={(
        <Button className="w-full" disabled={isSaving} onClick={handleSavePtCount}>
          {isSaving ? '추가하는 중' : '횟수 추가하기'}
        </Button>
      )}
    >
      <div className="flex flex-col gap-4">
        <Field label="회원 고르기">
          <select value={currentMemberId} onChange={(e) => setSelectedMember(e.target.value)} disabled={isPending}>
            {chatRooms.length === 0
              ? (
                <option value="">연결된 회원이 없습니다</option>
              ) : (
                chatRooms.map((room) => (
                  <option key={room.memberId} value={room.memberId}>
                    {room.opponentName} 회원님
                  </option>
                ))
              )}
          </select>
        </Field>
        <Field label="추가할 횟수">
          <input
            type="number"
            inputMode="numeric"
            className="tabular-nums"
            placeholder="0"
            value={ptCount > 0 ? ptCount : ''}
            onChange={(e) => setPtCount(Number(e.target.value))}
          />
        </Field>
      </div>
    </Sheet>
  )
}


export default AddMemeberComponent
