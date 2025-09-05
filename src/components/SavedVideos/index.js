import {CgPlayListAdd} from 'react-icons/cg'

import Header from '../Header'
import SideNavbar from '../SideNavbar'
import TrendingVideoCard from '../TrendingVideoCard'
import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  SavedMainContainer,
  SavedContainer,
  SavedTitleIconContainer,
  SavedVideoTitle,
  SavedVideoList,
  SavedText,
  NoSavedVideosView,
  NoSavedVideosImage,
  NoSavedVideosHeading,
  NoSavedVideosNote,
} from './savedVideosStyledComponents'

const SavedVideos = () => (
  <NxtWatchAppContext.Consumer>
    {value => {
      const {isDarkTheme, savedVideos} = value

      const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9'
      const bannerBgColor = isDarkTheme ? '#181818' : '#ebebeb'
      const textColor = isDarkTheme ? '#f9f9f9' : '#231f20'
      const headingColor = isDarkTheme ? '#f1f5f9' : '#1e293b'
      const noteColor = isDarkTheme ? '#e2e8f0' : '#475569'

      return (
        <>
          <Header />
          <SavedMainContainer>
            <SideNavbar />
            <SavedContainer data-testid="savedVideos" bgColor={bgColor}>
              {savedVideos.length > 0 ? (
                <>
                  <SavedVideoTitle data-testid="banner" bgColor={bannerBgColor}>
                    <SavedTitleIconContainer bgColor={bgColor}>
                      <CgPlayListAdd size={35} color="#ff0000" />
                    </SavedTitleIconContainer>
                    <SavedText color={textColor}>Saved Videos</SavedText>
                  </SavedVideoTitle>
                  <SavedVideoList>
                    {savedVideos.map(eachVideo => (
                      <TrendingVideoCard
                        key={eachVideo.id}
                        videoDetails={eachVideo}
                      />
                    ))}
                  </SavedVideoList>
                </>
              ) : (
                <NoSavedVideosView>
                  <NoSavedVideosImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                  />
                  <NoSavedVideosHeading headingColor={headingColor}>
                    No saved videos found
                  </NoSavedVideosHeading>
                  <NoSavedVideosNote noteColor={noteColor}>
                    You can save your videos while watching them
                  </NoSavedVideosNote>
                </NoSavedVideosView>
              )}
            </SavedContainer>
          </SavedMainContainer>
        </>
      )
    }}
  </NxtWatchAppContext.Consumer>
)

export default SavedVideos
