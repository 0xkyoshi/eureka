import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
// import { LucideIcon } from 'lucide-react'; // Note: Use lucide-react icons

const Header = () => {
  const { wallet, setWallet,   } = useApp();
  const navigate = useNavigate()

  const connectWallet = () => {
    const mockWallet = "0x" + Math.random().toString(16).substr(2, 8);
    setWallet(mockWallet);
  };

  const truncateAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold text-lg" style={{ letterSpacing: '-0.05em' }}>CQ</span>
            </div>
            <span className="text-xl font-semibold tracking-tight gradient-text">Celo Quiz</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => navigate('/')}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => navigate('/leaderboard')}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Leaderboard
            </button>
            {wallet && (
              <button 
                onClick={() => navigate('/progress')}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                Progress
              </button>
            )}
          </nav>

          <div>
            {wallet ? (
              <div className="flex items-center space-x-3">
                <div className="px-4 py-2 rounded-lg border border-gray-200 bg-gray-50">
                  <span className="text-sm font-medium text-gray-700">{truncateAddress(wallet)}</span>
                </div>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="px-5 py-2 rounded-lg font-medium text-sm text-white transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #35D07F 0%, #FBCC5C 100%)' }}
              >
                Connect MiniPay
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;