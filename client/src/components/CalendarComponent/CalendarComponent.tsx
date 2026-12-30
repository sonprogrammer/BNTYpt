import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from 'date-fns'
import { ko } from 'date-fns/locale'
import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { useRecoilValue } from 'recoil'

import toast from 'react-hot-toast'
import { useGetCalendarRecords } from '../../hooks/useGetCalendarRecords'
import { useAddCalendarRecord } from '../../hooks/useAddCalendarRecord'
import { userState } from '../../state/userState'
import { Button } from '../ui/Button'
import { Field } from '../ui/Field'
import { PageHeading } from '../ui/PageHeading'
import { Sheet } from '../ui/Sheet'
import { CalendarDayDetails } from './CalendarDayDetails'
import { MonthCalendar } from './MonthCalendar'
import { StyledCalendarLayout } from './style'


type Records = {
    date: string;
    diet?: string;
    workout?: string;
}

const CalendarComponent = () => {
    const [currentDate, setCurrentDate] = useState<Date>(new Date())
    const [selectedDate, setSelectedDate] = useState<Date>(new Date())
    const [add, setAdd] = useState<boolean>(false)
    const [workout, setWorkout] = useState<string>('')
    const [diet, setDiet] = useState<string>('')

    const user = useRecoilValue(userState)



    const { data, isPending, isLoadingError } = useGetCalendarRecords()
    const { mutate: addRecord, isPending: isAdding } = useAddCalendarRecord()


    const { days, leadingEmptyDays } = useMemo(() => {
        const firstDayOfMonth = startOfMonth(currentDate)
        const lastDayOfMonth = endOfMonth(currentDate)
        return {
            days: eachDayOfInterval({ start: firstDayOfMonth, end: lastDayOfMonth }),
            leadingEmptyDays: getDay(firstDayOfMonth)
        }
    }, [currentDate])

    const recordsMap = useMemo(() => {
        const map: Record<string, Records> = {}
        data?.calendars.forEach(record => {
            const date = format(new Date(record.date), 'yyyy-MM-dd')
            const saved = map[date]

            map[date] = {
                date,
                diet: [saved?.diet, record.diet].filter(Boolean).join('\n'),
                workout: [saved?.workout, record.workout].filter(Boolean).join('\n')
            }
        })
        return map
    }, [data])



    const handlePostClick = () => {
        if (!user) {
            toast.error('사용자 정보를 확인할 수 없습니다.')
            return
        }
        if (!workout.trim() && !diet.trim()) {
            toast.error('운동이나 식단 중 하나는 적어 주세요.')
            return
        }
        const formatDate = format(selectedDate, 'yyyy-MM-dd')

        const formData: Records = {
            date: formatDate,
            workout: workout.trim(),
            diet: diet.trim(),
        }
      
        addRecord(formData, {
            onSuccess: () => {
                toast.success('기록을 저장했어요.')
                setWorkout('')
                setDiet('')
                setAdd(false)
            },
            onError: () => {
                toast.error('기록을 저장하지 못했어요.')
            }
        })


    }
    const selectedDateString =  format(selectedDate, 'yyyy-MM-dd')
    const selectedRecord = recordsMap[selectedDateString] || null;


    return (
        <>
            <PageHeading
                title="운동·식단 기록"
                action={(
                    <Button variant={add ? 'secondary' : 'primary'} onClick={() => setAdd(true)}>
                        <Plus size={20} aria-hidden="true" />
                        기록 추가
                    </Button>
                )}
            />
            <StyledCalendarLayout>
                <MonthCalendar
                    month={currentDate}
                    days={days}
                    leadingEmptyDays={leadingEmptyDays}
                    selectedDate={selectedDate}
                    records={recordsMap}
                    onPreviousMonth={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
                    onNextMonth={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
                    onSelectDate={setSelectedDate}
                />
                <CalendarDayDetails
                    date={selectedDate}
                    workout={selectedRecord?.workout}
                    diet={selectedRecord?.diet}
                    isPending={isPending}
                    isError={isLoadingError}
                />
            </StyledCalendarLayout>

            <Sheet
                open={add}
                title={format(selectedDate, 'M월 d일 EEEE 기록', { locale: ko })}
                onClose={() => setAdd(false)}
                actions={(
                    <Button className="w-full" disabled={isAdding} onClick={handlePostClick}>
                        {isAdding ? '저장하는 중' : '기록 저장하기'}
                    </Button>
                )}
            >
                <div className="flex flex-col gap-4">
                    <Field label="운동">
                        <textarea
                            rows={4}
                            placeholder="수행한 운동 루틴을 적어주세요"
                            value={workout}
                            onChange={(e) => setWorkout(e.target.value)}
                        />
                    </Field>
                    <Field label="식단">
                        <textarea
                            rows={4}
                            placeholder="무엇을 드셨나요?"
                            value={diet}
                            onChange={(e) => setDiet(e.target.value)}
                        />
                    </Field>
                </div>
            </Sheet>
        </>
    )
}

export default CalendarComponent
