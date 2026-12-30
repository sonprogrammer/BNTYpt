/* eslint-disable */
import { lazy } from 'react'
import './App.css'
import { LoadingComponent } from './components/LoadingComponent'
import { NotFoundComponent } from './components/NotFoundComponent'
import { OfflineNoticeComponent } from './components/OfflineNoticeComponent'
import { RotateNoticeComponent } from './components/RotateNoticeComponent'
import { PageLoader } from './components/PageLoader'
import { LandingPage } from './pages/LandingPage'
import { LayoutPage } from './pages/LayoutPage'
import { Route, Routes } from 'react-router-dom'
import { BodyCheckPageSkeleton, CalendarPageSkeleton, ChatPageSkeleton, ChatRoomPageSkeleton, CheckInPageSkeleton, MainPageSkeleton, NotePageSkeleton } from './skeleton';








export const KakaoCallbackPage = lazy(() => 
  import('./pages/KakaoCallback').then(module => ({default: module.KakaoCallbackPage}))
)
export const MainPage = lazy(() =>
  import('./pages/MainPage').then(module => ({ default: module.MainPage }))
);
export const BodyCheckPage = lazy(() =>
  import('./pages/BodyCheckPage').then(module => ({ default: module.BodyCheckPage }))
);
export const CalendarPage = lazy(() =>
  import('./pages/CalendarPage').then(module => ({ default: module.CalendarPage }))
);
export const ChatPage = lazy(() =>
  import('./pages/ChatPage').then(module => ({ default: module.ChatPage }))
);
export const NotePage = lazy(() =>
  import('./pages/NotePage').then(module => ({ default: module.NotePage }))
);
export const ChatRoomPage = lazy(() =>
  import('./pages/ChatRoomPage').then(module => ({ default: module.ChatRoomPage }))
);
export const CheckInPage = lazy(() =>
  import('./pages/CheckInPage').then(module => ({ default: module.CheckInPage }))
);

function App() {


  return (
    <>
    <RotateNoticeComponent />
    <OfflineNoticeComponent />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        

        <Route path='*' element={<NotFoundComponent />} />
        <Route path='/callback' element={
          <PageLoader skeleton={<LoadingComponent message="카카오 로그인 중이에요. 곧 BNTY로 이동할게요." />}>
            <KakaoCallbackPage />
          </PageLoader>
        } />

        <Route element={<LayoutPage />}>
          <Route path='/browse' element={
            <PageLoader skeleton={<MainPageSkeleton />}>
              <MainPage />
            </PageLoader>
          } />
          <Route path='/bodycheck' element={
            <PageLoader skeleton={<BodyCheckPageSkeleton />}>
              <BodyCheckPage />
            </PageLoader>
          } />
          <Route path='/calendar' element={
            <PageLoader skeleton={<CalendarPageSkeleton />}>
              <CalendarPage />
            </PageLoader>
          } />
          <Route path='/chat' element={
            <PageLoader skeleton={<ChatPageSkeleton />}>
              <ChatPage />
            </PageLoader>
          } />
          <Route path='/chat/:chatRoomId' element={
            <PageLoader skeleton={<ChatRoomPageSkeleton />}>
              <ChatRoomPage />
            </PageLoader>
          } />
          <Route path='/note' element={
            <PageLoader skeleton={<NotePageSkeleton />}>
              <NotePage />
            </PageLoader>
          } />
          <Route path='/check-in' element={
            <PageLoader skeleton={<CheckInPageSkeleton />}>
              <CheckInPage />
            </PageLoader>
          } />
        </Route>
      </Routes>

    </>
  )
}

export default App
