import {Link} from 'react-router-dom'
import NxtWatchAppContext from '../../context/NxtWatchAppContext'
import {
  ListItem,
  ThumbNailImage,
  VideoDetails,
  ProfileImage,
  ContentSection,
  Title,
  ChannelName,
  ViewsAndDate,
  Dot,
} from './homeVideoCardStyledComponents'

const HomeVideoCard = props => {
  const {video} = props
  const {
    id,
    title,
    thumbnailUrl,
    viewCount,
    publishedAt,
    name,
    profileImageUrl,
  } = video

  return (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const titleColor = isDarkTheme ? '#f9f9f9' : '#313131'
        const channelAndViwesColor = isDarkTheme ? '#94a3b8' : '#64748b'

        return (
          <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
            <ListItem>
              <ThumbNailImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoDetails>
                <ProfileImage src={profileImageUrl} alt="channel logo" />
                <ContentSection>
                  <Title titleColor={titleColor}>{title}</Title>
                  <ChannelName channelAndViwesColor={channelAndViwesColor}>
                    {name}
                  </ChannelName>
                  <ViewsAndDate channelAndViwesColor={channelAndViwesColor}>
                    {viewCount} views<Dot> &#8226; </Dot> {publishedAt}
                  </ViewsAndDate>
                </ContentSection>
              </VideoDetails>
            </ListItem>
          </Link>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )
}

export default HomeVideoCard
