import TextButton from '../components/TextButton';
import ImageButton from '../components/ImageButton';
import VideoButton from '../components/VideoButton';
import CodeBlock from '../components/CodeBlock';

const Tools = () => {
    return (
        <Container>
            <TextButton createBlock={createBlock}></TextButton>
            <ImageButton createBlock={createBlock}></ImageButton>
            <CodeBlock createBlock={createBlock}></CodeBlock>
            <VideoButton createBlock={createBlock}></VideoButton>
        </Container>
    )
}

export default Tools;

const Container = styled.div`
  margin-left: 20px;
  display: flex;
  gap: 10px;
`