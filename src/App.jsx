import NavBar from "./components/NavBar";
import HeroBanner from "./components/HeroBanner";
import VideoTestimoni from "./components/VideoTestimoni";
import SectionWrapper from "./components/SectionWrapper";
import { AllVideosTestimoni } from "./components/AllVideosTestimoni";
import { Mission } from "./components/Mission";
import { Download } from "./components/Download";
import { Courses } from "./components/Courses";
import { Articles } from "./components/Articles";
import { Quote } from "./components/Quote";
import { OurMission } from "./components/OurMission";
import { Differences } from "./components/Differences";
import { Counter } from "./components/Counter";
import { Volunteer } from "./components/Volunteer";
import { Experts } from "./components/Experts";
import { Curriculum } from "./components/Curriculum";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col pt-[120px] overflow-x-hidden">
      <NavBar />

      <SectionWrapper>
        <HeroBanner />
      </SectionWrapper>

      <SectionWrapper>
        <VideoTestimoni />
      </SectionWrapper>

      <SectionWrapper>
        <AllVideosTestimoni />
      </SectionWrapper>

      <SectionWrapper>
        <Mission />
      </SectionWrapper>

      <SectionWrapper>
        <Download/>
      </SectionWrapper>

      <SectionWrapper>
        <Courses/>
      </SectionWrapper>

      <SectionWrapper>
        <Articles/>
      </SectionWrapper>

      <SectionWrapper>
        <Quote/>
      </SectionWrapper>

      <SectionWrapper full>
        <OurMission/>
      </SectionWrapper>

      <SectionWrapper>
        <Differences/>
      </SectionWrapper>

      <SectionWrapper full>
        <Counter/>
      </SectionWrapper>

      <SectionWrapper>
        <Volunteer/>
      </SectionWrapper>
      <SectionWrapper>
        <Experts/>
      </SectionWrapper>
      <SectionWrapper>
        <Curriculum/>
      </SectionWrapper>
      <SectionWrapper full>
        <Contact/>
      </SectionWrapper>
      <SectionWrapper>
        <Footer/>
      </SectionWrapper>
    </div>
  );
}


export default App;
