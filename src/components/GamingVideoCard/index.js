import {Link} from 'react-router-dom'
import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  GamingListItem,
  GamingThumbNailImage,
  GamingContentSection,
  GamingTitle,
  GamingViewsAndDate,
} from './gamingVideoCardStyledComponents'

const GamingVideoCard = props => {
  const {videoDetails} = props
  const {id, title, thumbnailUrl, viewCount} = videoDetails

  return (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const titleColor = isDarkTheme ? '#f9f9f9' : '#1e293b'
        const textColor = isDarkTheme ? '#94a3b8' : '#616e7c'

        return (
          <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
            <GamingListItem>
              <GamingThumbNailImage src={thumbnailUrl} alt="video thumbnail" />
              <GamingContentSection>
                <GamingTitle textColor={titleColor}>{title}</GamingTitle>
                <GamingViewsAndDate textColor={textColor}>
                  {viewCount} Watching Worldwide
                </GamingViewsAndDate>
              </GamingContentSection>
            </GamingListItem>
          </Link>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )
}

export default GamingVideoCard
