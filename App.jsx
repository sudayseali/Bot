Import React, { useState, useEffect, createContext, useContext } from 'react';
import { 
  Users, 
  CheckSquare, 
  CreditCard, 
  Settings, 
  LogOut, 
  LayoutDashboard, 
  Moon, 
  Sun, 
  Plus, 
  Search, 
  MoreVertical, 
  Globe,
  CheckCircle,
  XCircle,
  Menu,
  X
} from 'lucide-react';

// --- MOCK DATA ---
const mockUsers = [
  { id: 1, username: '@ahmed_ali', balance: 15.50, status: 'Active', joined: '2023-10-01' },
  { id: 2, username: '@sara_hassan', balance: 42.00, status: 'Banned', joined: '2023-11-12' },
  { id: 3, username: '@moha_dev', balance: 5.00, status: 'Active', joined: '2024-01-05' },
  { id: 4, username: '@fatima_nur', balance: 100.25, status: 'Active', joined: '2024-02-20' },
  { id: 5, username: '@khalid_omar', balance: 0.00, status: 'Inactive', joined: '2024-03-01' },
];

const mockTasks = [
  { id: 1, title: { en: 'Watch Video', so: 'Daawo Muuqaalka', ar: 'شاهد الفيديو' }, reward: 0.50, type: 'Video', status: 'Active' },
  { id: 2, title: { en: 'Install App', so: 'Soo Degso App-ka', ar: 'تثبيت التطبيق' }, reward: 1.20, type: 'App Install', status: 'Paused' },
  { id: 3, title: { en: 'Invite Friend', so: 'Casuumaad', ar: 'دعوة صديق' }, reward: 0.10, type: 'Referral', status: 'Active' },
];

const mockWithdrawals = [
  { id: 1, username: '@ahmed_ali', amount: 10.00, method: 'EVC Plus', status: 'Pending' },
  { id: 2, username: '@sara_hassan', amount: 25.00, method: 'Zaad', status: 'Approved' },
  { id: 3, username: '@moha_dev', amount: 5.00, method: 'Sahal', status: 'Rejected' },
];

// --- TRANSLATIONS ---
const translations = {
  en: {
    dashboard: 'Dashboard',
    users: 'Users',
    tasks: 'Tasks',
    withdraws: 'Withdraws',
    settings: 'Settings',
    logout: 'Logout',
    totalUsers: 'Total Users',
    totalTasks: 'Total Tasks',
    withdrawRequests: 'Withdraw Requests',
    monthlyActive: 'Monthly Active',
    welcome: 'Welcome back, Admin!',
    addTask: 'Add Task',
    search: 'Search...',
    status: 'Status',
    actions: 'Actions',
    title: 'Title',
    reward: 'Reward',
    type: 'Type',
    save: 'Save Changes',
    login: 'Login',
    password: 'Password',
    rememberMe: 'Remember me',
    signIn: 'Sign In',
    approve: 'Approve',
    reject: 'Reject',
    ban: 'Ban',
    unban: 'Unban',
    view: 'View',
    defaultCurrency: 'Default Currency',
    language: 'Language',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    apiKeys: 'API Keys',
    active: 'Active',
    banned: 'Banned',
    inactive: 'Inactive',
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    recentActivity: 'Weekly User Activity'
  },
  so: {
    dashboard: 'Dashboodhka',
    users: 'Isticmaalayaasha',
    tasks: 'Hawlaha',
    withdraws: 'Lacag Bixinta',
    settings: 'Settings-ka',
    logout: 'Ka Bax',
    totalUsers: 'Wadarta Users-ka',
    totalTasks: 'Wadarta Hawlaha',
    withdrawRequests: 'Codsiyada Bixinta',
    monthlyActive: 'Active Bishan',
    welcome: 'Kusoo dhowow, Admin!',
    addTask: 'Kudar Hawl',
    search: 'Raadi...',
    status: 'Xaaladda',
    actions: 'Ficilada',
    title: 'Ciwaanka',
    reward: 'Abaalmarin',
    type: 'Nooca',
    save: 'Keydi',
    login: 'Soo Gal',
    password: 'Lambarka Sirta',
    rememberMe: 'I xusuusnow',
    signIn: 'Gudaha Ugal',
    approve: 'Ogolaaw',
    reject: 'Diid',
    ban: 'Xannib',
    unban: 'Fasax',
    view: 'Fiiri',
    defaultCurrency: 'Lacagta Default',
    language: 'Luqadda',
    theme: 'Muuqaalka',
    light: 'Iftiin',
    dark: 'Madow',
    apiKeys: 'API Keys',
    active: 'Shaqeynaya',
    banned: 'Xanniban',
    inactive: 'Ma Shaqeynayo',
    pending: 'Sugaaya',
    approved: 'La Ogolaaday',
    rejected: 'La Diiday',
    recentActivity: 'Dhaqdhaqaaqa Todobaadlaha'
  },
  ar: {
    dashboard: 'لوحة القيادة',
    users: 'المستخدمين',
    tasks: 'المهام',
    withdraws: 'السحوبات',
    settings: 'الإعدادات',
    logout: 'تسجيل خروج',
    totalUsers: 'إجمالي المستخدمين',
    totalTasks: 'إجمالي المهام',
    withdrawRequests: 'طلبات السحب',
    monthlyActive: 'نشط شهريا',
    welcome: 'مرحبا بك يا مدير!',
    addTask: 'إضافة مهمة',
    search: 'بحث...',
    status: 'الحالة',
    actions: 'إجراءات',
    title: 'العنوان',
    reward: 'المكافأة',
    type: 'النوع',
    save: 'حفظ التغييرات',
    login: 'تسجيل الدخول',
    password: 'كلمة المرور',
    rememberMe: 'تذكرني',
    signIn: 'دخول',
    approve: 'موافقة',
    reject: 'رفض',
    ban: 'حظر',
    unban: 'إلغاء الحظر',
    view: 'عرض',
    defaultCurrency: 'العملة الافتراضية',
    language: 'اللغة',
    theme: 'السمة',
    light: 'فاتح',
    dark: 'داكن',
    apiKeys: 'مفاتيح API',
    active: 'نشط',
    banned: 'محظور',
    inactive: 'غير نشط',
    pending: 'قيد الانتظار',
    approved: 'موافق عليه',
    rejected: 'مرفوض',
    recentActivity: 'نشاط المستخدم الأسبوعي'
  }
};

// --- CONTEXTS ---
const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [lang, setLang] = useState('en');
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null); // Auth state

  useEffect(() => {
    // Apply Dark Mode
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle RTL for Arabic
  useEffect(() => {
    if (lang === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.classList.add('font-cairo');
      document.documentElement.classList.remove('font-inter');
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.classList.add('font-inter');
      document.documentElement.classList.remove('font-cairo');
    }
  }, [lang]);

  const t = (key) => translations[lang][key] || key;

  return (
    <AppContext.Provider value={{ lang, setLang, darkMode, setDarkMode, user, setUser, t }}>
      {children}
    </AppContext.Provider>
  );
};

const useApp = () => useContext(AppContext);

// --- COMPONENTS ---

const Card = ({ title, value, icon: Icon, trend }) => {
  const { darkMode } = useApp();
  return (
    <div className={`p-6 rounded-xl shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-100 text-gray-900'}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <h3 className="text-2xl font-bold mt-2">{value}</h3>
        </div>
        <div className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
          <Icon className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center text-sm">
          <span className="text-green-500 font-medium">+{trend}%</span>
          <span className="text-gray-400 ml-2">from last month</span>
        </div>
      )}
    </div>
  );
};

const Badge = ({ status }) => {
  const styles = {
    Active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    Approved: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    Pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    Banned: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    Inactive: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    Paused: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  };
  
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || styles.Inactive}`}>
      {status}
    </span>
  );
};

const SimpleChart = () => {
  // Just a visual placeholder for a chart
  return (
    <div className="h-64 w-full flex items-end justify-between gap-2 px-4 pt-10 pb-2">
      {[35, 55, 40, 70, 50, 80, 65].map((h, i) => (
        <div key={i} className="w-full bg-blue-100 dark:bg-blue-900/30 rounded-t-sm relative group">
          <div 
            className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t-sm transition-all duration-500 hover:bg-blue-600"
            style={{ height: `${h}%` }}
          ></div>
        </div>
      ))}
    </div>
  );
};

// --- PAGES ---

const LoginPage = () => {
  const { setUser, setDarkMode, darkMode, t } = useApp();
  
  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ name: 'Admin User', email: 'admin@taskearn.so' });
  };

  return (
    <div className={`min-h-screen flex flex-col justify-center items-center p-4 transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className={`w-full max-w-md p-8 rounded-2xl shadow-xl border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 text-white mb-4">
            <CheckSquare className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">TaskEarn Admin</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">{t('welcome')}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">{t('login')} (Email)</label>
            <input 
              type="email" 
              defaultValue="admin@taskearn.so"
              className={`w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none transition-all ${darkMode ? 'bg-gray-700 border-gray-600 placeholder-gray-400' : 'bg-white border-gray-200'}`}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t('password')}</label>
            <input 
              type="password" 
              defaultValue="password123"
              className={`w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none transition-all ${darkMode ? 'bg-gray-700 border-gray-600 placeholder-gray-400' : 'bg-white border-gray-200'}`}
            />
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span>{t('rememberMe')}</span>
            </label>
          </div>

          <button 
            type="submit" 
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-lg shadow-blue-500/30"
          >
            {t('signIn')}
          </button>
        </form>

        <div className="mt-8 flex justify-center">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { t, darkMode } = useApp();
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title={t('totalUsers')} value="12,345" icon={Users} trend={12} />
        <Card title={t('totalTasks')} value="540" icon={CheckSquare} trend={5} />
        <Card title={t('withdrawRequests')} value="$1,250" icon={CreditCard} />
        <Card title={t('monthlyActive')} value="8,100" icon={Users} trend={8} />
      </div>

      <div className={`p-6 rounded-xl border shadow-sm ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
        <h3 className="text-lg font-bold mb-6">{t('recentActivity')}</h3>
        <SimpleChart />
      </div>
    </div>
  );
};

const TasksPage = () => {
  const { t, darkMode, lang } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">{t('tasks')}</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          {t('addTask')}
        </button>
      </div>

      <div className={`overflow-hidden rounded-xl border shadow-sm ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className={`uppercase tracking-wider border-b ${darkMode ? 'bg-gray-700/50 border-gray-700' : 'bg-gray-50 border-gray-100'}`}>
              <tr>
                <th className="px-6 py-4 font-semibold">{t('title')}</th>
                <th className="px-6 py-4 font-semibold">{t('reward')}</th>
                <th className="px-6 py-4 font-semibold">{t('type')}</th>
                <th className="px-6 py-4 font-semibold">{t('status')}</th>
                <th className="px-6 py-4 font-semibold text-right">{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {mockTasks.map((task) => (
                <tr key={task.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="px-6 py-4 font-medium">{task.title[lang] || task.title.en}</td>
                  <td className="px-6 py-4 text-green-600 font-bold">${task.reward.toFixed(2)}</td>
                  <td className="px-6 py-4">{task.type}</td>
                  <td className="px-6 py-4"><Badge status={task.status} /></td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-blue-600 transition-colors">
                      <MoreVertical className="w-5 h-5 ml-auto" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Placeholder */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className={`w-full max-w-lg rounded-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{t('addTask')}</h3>
              <button onClick={() => setIsModalOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-4">
              <input placeholder="Title (English)" className={`w-full p-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'}`} />
              <input placeholder="Title (Somali)" className={`w-full p-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'}`} />
              <div className="flex gap-4">
                <input placeholder="Reward ($)" type="number" className={`w-full p-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'}`} />
                <select className={`w-full p-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'}`}>
                  <option>Video</option>
                  <option>App Install</option>
                  <option>Referral</option>
                </select>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium mt-4 hover:bg-blue-700">Submit Task</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const UsersPage = () => {
  const { t, darkMode } = useApp();
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{t('users')}</h2>
      <div className={`overflow-hidden rounded-xl border shadow-sm ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
        <table className="w-full text-left text-sm">
          <thead className={`uppercase tracking-wider border-b ${darkMode ? 'bg-gray-700/50 border-gray-700' : 'bg-gray-50 border-gray-100'}`}>
            <tr>
              <th className="px-6 py-4 font-semibold">Username</th>
              <th className="px-6 py-4 font-semibold">Balance</th>
              <th className="px-6 py-4 font-semibold">{t('status')}</th>
              <th className="px-6 py-4 font-semibold">Joined</th>
              <th className="px-6 py-4 font-semibold text-right">{t('actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {mockUsers.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 font-medium flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs">
                    {u.username.substring(1, 3).toUpperCase()}
                  </div>
                  {u.username}
                </td>
                <td className="px-6 py-4">${u.balance.toFixed(2)}</td>
                <td className="px-6 py-4"><Badge status={u.status} /></td>
                <td className="px-6 py-4 text-gray-500">{u.joined}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200">{t('ban')}</button>
                  <button className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200">{t('view')}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const WithdrawsPage = () => {
  const { t, darkMode } = useApp();
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{t('withdraws')}</h2>
      <div className={`overflow-hidden rounded-xl border shadow-sm ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
        <table className="w-full text-left text-sm">
          <thead className={`uppercase tracking-wider border-b ${darkMode ? 'bg-gray-700/50 border-gray-700' : 'bg-gray-50 border-gray-100'}`}>
            <tr>
              <th className="px-6 py-4 font-semibold">User</th>
              <th className="px-6 py-4 font-semibold">Amount</th>
              <th className="px-6 py-4 font-semibold">Method</th>
              <th className="px-6 py-4 font-semibold">{t('status')}</th>
              <th className="px-6 py-4 font-semibold text-right">{t('actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {mockWithdrawals.map((w) => (
              <tr key={w.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 font-medium">{w.username}</td>
                <td className="px-6 py-4 font-bold text-green-600">${w.amount.toFixed(2)}</td>
                <td className="px-6 py-4">{w.method}</td>
                <td className="px-6 py-4"><Badge status={w.status} /></td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  {w.status === 'Pending' && (
                    <>
                      <button className="p-1.5 rounded-full bg-green-100 text-green-600 hover:bg-green-200"><CheckCircle className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-full bg-red-100 text-red-600 hover:bg-red-200"><XCircle className="w-4 h-4" /></button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SettingsPage = () => {
  const { t, darkMode, setDarkMode, lang, setLang } = useApp();
  
  return (
    <div className="max-w-2xl space-y-8">
      <h2 className="text-2xl font-bold">{t('settings')}</h2>
      
      <div className={`p-6 rounded-xl border shadow-sm space-y-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
        
        {/* Language */}
        <div>
          <label className="block text-sm font-medium mb-2">{t('language')}</label>
          <div className="flex gap-2">
            {['so', 'en', 'ar'].map(l => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${lang === l ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-gray-100 dark:hover:bg-gray-700 border-gray-200 dark:border-gray-600'}`}
              >
                {l === 'so' ? '🇸🇴 Somali' : l === 'en' ? '🇬🇧 English' : '🇸🇦 Arabic'}
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div>
          <label className="block text-sm font-medium mb-2">{t('theme')}</label>
          <div className="flex items-center gap-4 p-4 rounded-lg border bg-gray-50 dark:bg-gray-700/30 border-gray-200 dark:border-gray-600">
             <span className="text-sm">{darkMode ? t('dark') : t('light')} Mode</span>
             <button 
               onClick={() => setDarkMode(!darkMode)}
               className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}
             >
               <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
             </button>
          </div>
        </div>

        {/* Configs */}
        <div className="grid gap-4">
           <div>
             <label className="block text-sm font-medium mb-1">{t('defaultCurrency')}</label>
             <select className={`w-full p-2 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white'}`}>
               <option>USD ($)</option>
               <option>SLSH</option>
             </select>
           </div>
           <div>
             <label className="block text-sm font-medium mb-1">{t('apiKeys')} (Telegram Bot)</label>
             <input type="password" value="12345:ABC-DefGhiJklMno" readOnly className={`w-full p-2 rounded-lg border font-mono text-sm opacity-70 ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'}`} />
           </div>
        </div>

        <div className="pt-4">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
            {t('save')}
          </button>
        </div>

      </div>
    </div>
  );
};

// --- LAYOUT & ROUTING ---

const Layout = () => {
  const { user, setUser, darkMode, setDarkMode, lang, setLang, t } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navigation items
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { id: 'tasks', icon: CheckSquare, label: t('tasks') },
    { id: 'users', icon: Users, label: t('users') },
    { id: 'withdraws', icon: CreditCard, label: t('withdraws') },
    { id: 'settings', icon: Settings, label: t('settings') },
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'tasks': return <TasksPage />;
      case 'users': return <UsersPage />;
      case 'withdraws': return <WithdrawsPage />;
      case 'settings': return <SettingsPage />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className={`min-h-screen flex transition-colors duration-300 font-sans ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-40 w-64 transform transition-transform duration-200 ease-in-out border-r
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-800">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white mr-3">
            <CheckSquare size={20} />
          </div>
          <span className="font-bold text-lg tracking-tight">TaskEarn</span>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
                ${activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}
              `}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200 dark:border-gray-800">
          <button 
            onClick={() => setUser(null)}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-sm font-medium transition-colors"
          >
            <LogOut size={20} />
            {t('logout')}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Header */}
        <header className={`h-16 flex items-center justify-between px-4 md:px-8 border-b z-30 ${darkMode ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-200'} backdrop-blur-md sticky top-0`}>
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-gray-600 dark:text-gray-300">
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg">
              <Search size={16} className="mr-2" />
              <input placeholder={t('search')} className="bg-transparent outline-none text-sm w-48" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setLang(lang === 'so' ? 'en' : lang === 'en' ? 'ar' : 'so')} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2 text-sm font-medium">
              <Globe size={18} />
              <span className="uppercase">{lang}</span>
            </button>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="flex items-center gap-3 border-l pl-4 border-gray-200 dark:border-gray-700">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">Admin User</p>
                <p className="text-xs text-gray-500">Super Admin</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-600 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Admin" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {renderContent()}
        </div>

      </main>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 z-30 bg-black/50 md:hidden backdrop-blur-sm" />
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Cairo:wght@400;600;700&display=swap');
        .font-cairo { font-family: 'Cairo', sans-serif; }
        .font-inter { font-family: 'Inter', sans-serif; }
      `}</style>
    </div>
  );
};

// Main App Entry
const App = () => {
  return (
    <AppProvider>
      <MainSwitch />
    </AppProvider>
  );
};

const MainSwitch = () => {
  const { user } = useApp();
  return user ? <Layout /> : <LoginPage />;
};

export default App;
 Ka dhig desing 100% professional