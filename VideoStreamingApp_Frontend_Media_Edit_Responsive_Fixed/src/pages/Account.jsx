import { Mail, ShieldCheck, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useProfile } from '../context/ProfileContext'

export default function Account() {
  const { user } = useAuth()
  const { selectedProfile } = useProfile()
  return <div className="page-content narrow"><div className="page-heading"><div><p className="eyebrow">Account</p><h1>{user.fullName}</h1></div></div><section className="account-summary"><div className="account-avatar"><UserRound size={34} /></div><div><span>Email</span><p><Mail size={16} /> {user.email}</p></div><div><span>Role</span><p><ShieldCheck size={16} /> {user.role}</p></div><div><span>Selected profile</span><p><UserRound size={16} /> {selectedProfile?.displayName || 'No profile selected'}</p></div></section></div>
}
