import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import HeroBanner from '../components/HeroBanner'
import Loading from '../components/Loading'
import VideoRow from '../components/VideoRow'
import { useProfile } from '../context/ProfileContext'
import { getContinueWatching } from '../services/activity'
import { getErrorMessage } from '../services/api'
import { getCategories, getVideos, getVideosByCategory } from '../services/content'
import { addToWatchlist } from '../services/watchlist'

export default function Home() {
  const [videos, setVideos] = useState([])
  const [categoryRows, setCategoryRows] = useState([])
  const [continueVideos, setContinueVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const { selectedProfile } = useProfile()
  const profileId = selectedProfile?.profileId

  useEffect(() => {
    async function loadHome() {
      setLoading(true)
      try {
        const [allVideos, categories] = await Promise.all([getVideos(), getCategories()])
        setVideos(allVideos || [])
        const rows = await Promise.all((categories || []).slice(0, 3).map(async (category) => ({
          category,
          videos: await getVideosByCategory(category.categoryId),
        })))
        setCategoryRows(rows.filter((row) => row.videos.length))
        if (profileId) {
          const history = await getContinueWatching(profileId)
          const ids = new Set(history.filter((item) => !item.completed).map((item) => item.videoId))
          setContinueVideos(allVideos.filter((video) => ids.has(video.videoId)))
        }
      } catch (error) { toast.error(getErrorMessage(error)) } finally { setLoading(false) }
    }
    loadHome()
  }, [profileId])

  async function onWatchlist(videoId) {
    if (!selectedProfile) return toast.info('Choose a profile first')
    try { await addToWatchlist(selectedProfile.profileId, videoId); toast.success('Added to watchlist') } catch (error) { toast.error(getErrorMessage(error)) }
  }

  if (loading) return <Loading label="Preparing your home screen" />
  return <>
    <HeroBanner video={videos[0]} />
    <div className="page-content home-content">
      {continueVideos.length > 0 && <VideoRow title="Continue watching" videos={continueVideos} onWatchlist={onWatchlist} linkTo="/continue-watching" />}
      <VideoRow title="All titles" videos={videos} onWatchlist={onWatchlist} linkTo="/browse" />
      <VideoRow title="Movies" videos={videos.filter((video) => video.contentType === 'MOVIE')} onWatchlist={onWatchlist} linkTo="/movies" />
      <VideoRow title="Web series" videos={videos.filter((video) => video.contentType === 'WEB_SERIES')} onWatchlist={onWatchlist} linkTo="/series" />
      {categoryRows.map((row) => <VideoRow key={row.category.categoryId} title={row.category.categoryName} videos={row.videos} onWatchlist={onWatchlist} linkTo={`/categories?category=${row.category.categoryId}`} />)}
    </div>
  </>
}
