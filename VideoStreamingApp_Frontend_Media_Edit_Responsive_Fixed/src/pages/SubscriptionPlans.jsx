import { Check, MonitorPlay } from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import EmptyState from '../components/EmptyState'
import Loading from '../components/Loading'
import { getErrorMessage } from '../services/api'
import { getPlans } from '../services/content'
import { enums } from '../services/config'
import { subscribe } from '../services/subscriptions'

export default function SubscriptionPlans() {
  const [plans, setPlans] = useState([])
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('UPI')
  const [autoRenew, setAutoRenew] = useState(false)
  const [loading, setLoading] = useState(true)
  useEffect(() => { getPlans().then(setPlans).catch((error) => toast.error(getErrorMessage(error))).finally(() => setLoading(false)) }, [])
  async function confirmSubscription(event) { event.preventDefault(); try { await subscribe({ planId: selectedPlan.planId, paymentMethod, autoRenew }); toast.success('Subscription activated'); setSelectedPlan(null) } catch (error) { toast.error(getErrorMessage(error)) } }
  return <div className="page-content"><div className="page-heading"><div><p className="eyebrow">Watch without limits</p><h1>Subscription plans</h1><p>Choose from the active plans configured.</p></div></div>{loading ? <Loading /> : plans.length ? <div className="plan-grid">{plans.map((plan) => <article className="plan-card" key={plan.planId}><div className="plan-icon"><MonitorPlay /></div><p className="eyebrow">{plan.videoQuality}</p><h2>{plan.planName}</h2><p>{plan.description}</p><div className="plan-price"><span>₹</span>{Number(plan.price).toLocaleString('en-IN')}<small> / {plan.durationDays} days</small></div><ul><li><Check size={16} /> Up to {plan.maxScreens} active screen{plan.maxScreens > 1 ? 's' : ''}</li><li><Check size={16} /> {plan.videoQuality.replaceAll('_', ' ')} quality</li>{(plan.allowedVideoLevels || []).map((level) => <li key={level}><Check size={16} /> {level[0] + level.slice(1).toLowerCase()} videos</li>)}</ul><button className="button primary wide" onClick={() => setSelectedPlan(plan)}>Choose plan</button></article>)}</div> : <EmptyState title="No plans available" />}{selectedPlan && <div className="modal-backdrop" onMouseDown={() => setSelectedPlan(null)}><form className="modal" onSubmit={confirmSubscription} onMouseDown={(e) => e.stopPropagation()}><p className="eyebrow">Confirm subscription</p><h2>{selectedPlan.planName}</h2><label>Payment method<select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>{enums.paymentMethods.map((method) => <option key={method}>{method}</option>)}</select></label><label className="checkbox-row"><input type="checkbox" checked={autoRenew} onChange={(e) => setAutoRenew(e.target.checked)} /> Enable automatic renewal</label><div className="button-row"><button type="button" className="button secondary" onClick={() => setSelectedPlan(null)}>Cancel</button><button className="button primary">Pay ₹{Number(selectedPlan.price).toLocaleString('en-IN')}</button></div></form></div>}</div>
}
