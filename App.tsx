import React, { useState, useEffect } from 'react';
import { 
  User, 
  Event, 
  Registration, 
  Achievement, 
  UserRole, 
  EventStatus, 
  RegistrationStatus,
  ViewState
} from './types';
import Layout from './components/Layout';
import Home from './pages/Home';
import EventDetail from './pages/EventDetail';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Achievements from './pages/Achievements';
import Auth from './pages/Auth';

// --- MOCK DATA ---
const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: '2024 春季校园黑客马拉松',
    date: '2024-10-15',
    location: '科技创新中心',
    description: '加入我们，体验24小时的代码狂欢。4人一组，挑战极限，赢取丰厚奖品。现场提供不限量的咖啡和零食，更有技术大牛现场指导。',
    image: 'https://picsum.photos/800/600?random=1',
    capacity: 100,
    enrolled: 3, // Updated to match MOCK_REGISTRATIONS
    status: EventStatus.OPEN,
    organizer: '计算机协会'
  },
  {
    id: '2',
    title: '金秋校园草地音乐节',
    date: '2024-11-05',
    location: '北区大草坪',
    description: '汇聚校园十佳歌手与人气乐队，为您带来一场视听盛宴。在秋日的午后，带上野餐垫，享受音乐与自由。',
    image: 'https://picsum.photos/800/600?random=2',
    capacity: 500,
    enrolled: 1, // Updated to match MOCK_REGISTRATIONS
    status: EventStatus.OPEN,
    organizer: '吉他社 & 学生会'
  },
  {
    id: '3',
    title: '互联网大厂秋季招聘会',
    date: '2024-09-20',
    location: '综合体育馆',
    description: '腾讯、阿里、字节跳动等名企入驻。请携带简历，着正装出席。现场提供简历修改和模拟面试服务。',
    image: 'https://picsum.photos/800/600?random=3',
    capacity: 200,
    enrolled: 2, // Updated to match MOCK_REGISTRATIONS
    status: EventStatus.CLOSED,
    organizer: '就业指导中心'
  }
];

const MOCK_REGISTRATIONS: Registration[] = [
  {
    id: 'r1',
    eventId: '1',
    userId: 'student_1',
    userName: '王小明',
    userEmail: 'wang.xm@uni.edu.cn',
    status: RegistrationStatus.REGISTERED,
    timestamp: 1697340000000
  },
  {
    id: 'r2',
    eventId: '1',
    userId: 'student_2',
    userName: '张伟',
    userEmail: 'zhang.wei@uni.edu.cn',
    status: RegistrationStatus.CHECKED_IN,
    timestamp: 1697350000000
  },
  {
    id: 'r3',
    eventId: '1',
    userId: 'student_3',
    userName: '李娜',
    userEmail: 'li.na@uni.edu.cn',
    status: RegistrationStatus.REGISTERED,
    timestamp: 1697360000000
  },
  {
    id: 'r4',
    eventId: '2',
    userId: 'student_4',
    userName: '刘洋',
    userEmail: 'liu.yang@uni.edu.cn',
    status: RegistrationStatus.REGISTERED,
    timestamp: 1698000000000
  },
  {
    id: 'r5',
    eventId: '3',
    userId: 'student_1',
    userName: '王小明',
    userEmail: 'wang.xm@uni.edu.cn',
    status: RegistrationStatus.CHECKED_IN,
    timestamp: 1695100000000
  },
  {
    id: 'r6',
    eventId: '3',
    userId: 'student_5',
    userName: '陈晨',
    userEmail: 'chen.chen@uni.edu.cn',
    status: RegistrationStatus.REGISTERED,
    timestamp: 1695110000000
  }
];

const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: '101',
    eventId: '1',
    userId: 'u2',
    userName: '李明',
    imageUrl: 'https://picsum.photos/400/300?random=10',
    description: '我们小组在黑客松拿到了二等奖！做了一个基于 AI 的校园导览小程序，太激动了！',
    likes: 34,
    approved: true
  },
  {
    id: '102',
    eventId: '2',
    userId: 'u3',
    userName: '张雅文',
    imageUrl: 'https://picsum.photos/400/300?random=11',
    description: '第一次在几百人面前演出，虽然很紧张但是很享受舞台！感谢大家的支持！',
    likes: 12,
    approved: true
  }
];

// Default users for easier testing
const DEFAULT_USERS: User[] = [
  {
    id: 'admin1',
    name: '系统管理员',
    email: 'admin@uni.edu.cn',
    password: 'admin',
    role: UserRole.ADMIN
  },
  {
    id: 'student1',
    name: '张同学',
    email: 'student@uni.edu.cn',
    password: '123',
    role: UserRole.STUDENT
  }
];

const STORAGE_KEY_USERS = 'uni_event_users_v1';
const STORAGE_KEY_EVENTS = 'uni_events_v1';
const STORAGE_KEY_REGS = 'uni_regs_v1';
const STORAGE_KEY_ACH = 'uni_ach_v1';
const STORAGE_KEY_SESSION = 'uni_session_v1';

const sortEventsByDate = (list: Event[]) => {
  return [...list].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

const App: React.FC = () => {
  // --- STATE ---
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [registrations, setRegistrations] = useState<Registration[]>(MOCK_REGISTRATIONS);
  const [achievements, setAchievements] = useState<Achievement[]>(MOCK_ACHIEVEMENTS);

  // Initialize Users from LocalStorage
  useEffect(() => {
    const storedUsers = localStorage.getItem(STORAGE_KEY_USERS);
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      setUsers(DEFAULT_USERS);
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(DEFAULT_USERS));
    }
  }, []);

  // Initialize data from LocalStorage (events / regs / achievements / session)
  useEffect(() => {
    const storedEvents = localStorage.getItem(STORAGE_KEY_EVENTS);
    const storedRegs = localStorage.getItem(STORAGE_KEY_REGS);
    const storedAch = localStorage.getItem(STORAGE_KEY_ACH);
    const storedSession = localStorage.getItem(STORAGE_KEY_SESSION);

    if (storedEvents) setEvents(sortEventsByDate(JSON.parse(storedEvents)));
    else setEvents(sortEventsByDate(MOCK_EVENTS));

    if (storedRegs) setRegistrations(JSON.parse(storedRegs));
    else setRegistrations(MOCK_REGISTRATIONS);

    if (storedAch) setAchievements(JSON.parse(storedAch));
    else setAchievements(MOCK_ACHIEVEMENTS);

    if (storedSession) setCurrentUser(JSON.parse(storedSession));
  }, []);

  // Persist data to LocalStorage for a smoother demo体验
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_REGS, JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ACH, JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEY_SESSION);
    }
  }, [currentUser]);

  // --- ACTIONS ---

  const handleLogin = (email: string, pass: string) => {
    const user = users.find(u => u.email === email && u.password === pass);
    if (user) {
      setCurrentUser(user);
      setCurrentView('HOME');
      localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(user));
    } else {
      alert('邮箱或密码错误');
    }
  };

  const handleRegister = (name: string, email: string, pass: string, role: UserRole) => {
    if (users.find(u => u.email === email)) {
      alert('该邮箱已被注册');
      return;
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password: pass,
      role
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(updatedUsers));
    
    setCurrentUser(newUser);
    setCurrentView('HOME');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('HOME');
    localStorage.removeItem(STORAGE_KEY_SESSION);
  };

  const navigateToEvent = (id: string) => {
    setSelectedEventId(id);
    setCurrentView('EVENT_DETAIL');
  };

  const registerForEvent = () => {
    if (!currentUser || !selectedEventId) {
      setCurrentView('LOGIN'); // Redirect to login if trying to register
      return;
    }

    const targetEvent = events.find(e => e.id === selectedEventId);
    if (!targetEvent) return;

    const alreadyRegistered = registrations.some(
      r => r.eventId === selectedEventId && r.userId === currentUser.id
    );
    if (alreadyRegistered) {
      alert('您已报名该活动');
      return;
    }

    if (targetEvent.status !== EventStatus.OPEN) {
      alert('活动已关闭报名');
      return;
    }

    if (targetEvent.enrolled >= targetEvent.capacity) {
      alert('名额已满，请关注其他活动');
      return;
    }
    
    const newReg: Registration = {
      id: Math.random().toString(36).substr(2, 9),
      eventId: selectedEventId,
      userId: currentUser.id,
      userName: currentUser.name, 
      userEmail: currentUser.email,
      status: RegistrationStatus.REGISTERED,
      timestamp: Date.now()
    };

    setRegistrations([...registrations, newReg]);
    
    // Update event enrolled count
    setEvents(
      sortEventsByDate(
        events.map(e => 
          e.id === selectedEventId ? { ...e, enrolled: e.enrolled + 1 } : e
        )
      )
    );
  };

  const createEvent = (eventData: any) => {
    const newEvent: Event = {
      ...eventData,
      id: Math.random().toString(36).substr(2, 9),
      enrolled: 0,
      status: EventStatus.OPEN
    };
    setEvents(sortEventsByDate([newEvent, ...events]));
  };

  const deleteEvent = (eventId: string) => {
    setEvents(sortEventsByDate(events.filter(e => e.id !== eventId)));
    // Optionally remove registrations for this event too
    setRegistrations(registrations.filter(r => r.eventId !== eventId));
  };

  const checkInUser = (qrCode: string): boolean => {
    return false;
  };

  const addAchievement = (ach: any) => {
    const newAch: Achievement = {
      ...ach,
      id: Math.random().toString(36).substr(2, 9),
      likes: 0,
      approved: true
    };
    setAchievements([newAch, ...achievements]);
  };

  const likeAchievement = (id: string) => {
    setAchievements(achievements.map(a => 
      a.id === id ? { ...a, likes: a.likes + 1 } : a
    ));
  };

  // --- RENDER ---

  const renderContent = () => {
    switch (currentView) {
      case 'LOGIN':
      case 'REGISTER':
        return (
          <Auth 
            currentView={currentView}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onSwitchMode={setCurrentView}
          />
        );
      
      case 'HOME':
        return <Home events={events} onEventClick={navigateToEvent} />;
      
      case 'EVENT_DETAIL':
        const event = events.find(e => e.id === selectedEventId);
        if (!event) return <Home events={events} onEventClick={navigateToEvent} />;
        return (
          <EventDetail 
            event={event} 
            currentUser={currentUser}
            isRegistered={!!registrations.find(r => r.eventId === event.id && r.userId === currentUser?.id)}
            onBack={() => setCurrentView('HOME')}
            onRegister={registerForEvent}
          />
        );

      case 'USER_DASHBOARD':
        if (!currentUser) return <Auth currentView="LOGIN" onLogin={handleLogin} onRegister={handleRegister} onSwitchMode={setCurrentView} />;
        const myRegs = registrations.filter(r => r.userId === currentUser.id);
        return <UserDashboard registrations={myRegs} events={events} />;

      case 'ADMIN_DASHBOARD':
        if (currentUser?.role !== UserRole.ADMIN) return <div className="text-center p-10 text-red-500">访问被拒绝：需要管理员权限</div>;
        return (
          <AdminDashboard 
            events={events} 
            registrations={registrations}
            onCreateEvent={createEvent}
            onDeleteEvent={deleteEvent}
            onCheckIn={checkInUser}
          />
        );

      case 'ACHIEVEMENTS':
        return (
          <Achievements 
            achievements={achievements}
            currentUser={currentUser}
            onAddAchievement={addAchievement}
            onLike={likeAchievement}
          />
        );

      default:
        return <Home events={events} onEventClick={navigateToEvent} />;
    }
  };

  return (
    <Layout 
      currentUser={currentUser} 
      currentView={currentView} 
      onNavigate={setCurrentView}
      onLogout={handleLogout}
      onLogin={() => setCurrentView('LOGIN')}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;