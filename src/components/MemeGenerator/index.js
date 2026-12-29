import {Component} from 'react'
import {
  PageContainer,
  Heading,
  ContentLayout,
  MemeForm,
  FieldLabel,
  FieldInput,
  FieldSelect,
  GenerateButton,
  MemeContainer,
  MemeText,
} from './styledComponents'
import './index.css'

const fontSizesOptionsList = [
  {optionId: '8', displayText: '8'},
  {optionId: '12', displayText: '12'},
  {optionId: '16', displayText: '16'},
  {optionId: '20', displayText: '20'},
  {optionId: '24', displayText: '24'},
  {optionId: '28', displayText: '28'},
  {optionId: '32', displayText: '32'},
]

const defaultFontSize = fontSizesOptionsList[0].optionId

class MemeGenerator extends Component {
  state = {
    imageUrl: '',
    topText: '',
    bottomText: '',
    fontSize: defaultFontSize,
    generatedMeme: {
      imageUrl: '',
      topText: '',
      bottomText: '',
      fontSize: defaultFontSize,
    },
  }

  onChangeInput = event => {
    const {name, value} = event.target
    this.setState({[name]: value})
  }

  onGenerateMeme = event => {
    event.preventDefault()
    const {imageUrl, topText, bottomText, fontSize} = this.state

    this.setState({
      generatedMeme: {
        imageUrl: imageUrl.trim(),
        topText,
        bottomText,
        fontSize,
      },
    })
  }

  render() {
    const {imageUrl, topText, bottomText, fontSize, generatedMeme} = this.state

    return (
      <PageContainer>
        <Heading>Meme Generator</Heading>
        <ContentLayout>
          <MemeForm onSubmit={this.onGenerateMeme}>
            <FieldLabel htmlFor="imageUrl">Image URL</FieldLabel>
            <FieldInput
              type="text"
              id="imageUrl"
              name="imageUrl"
              placeholder="Enter the Image URL"
              value={imageUrl}
              onChange={this.onChangeInput}
            />

            <FieldLabel htmlFor="topText">Top Text</FieldLabel>
            <FieldInput
              type="text"
              id="topText"
              name="topText"
              placeholder="Enter the Top Text"
              value={topText}
              onChange={this.onChangeInput}
            />

            <FieldLabel htmlFor="bottomText">Bottom Text</FieldLabel>
            <FieldInput
              type="text"
              id="bottomText"
              name="bottomText"
              placeholder="Enter the Bottom Text"
              value={bottomText}
              onChange={this.onChangeInput}
            />

            <FieldLabel htmlFor="fontSize">Font Size</FieldLabel>
            <FieldSelect
              id="fontSize"
              name="fontSize"
              value={fontSize}
              onChange={this.onChangeInput}
            >
              {fontSizesOptionsList.map(eachItem => (
                <option key={eachItem.optionId} value={eachItem.optionId}>
                  {eachItem.displayText}
                </option>
              ))}
            </FieldSelect>

            <GenerateButton type="submit">Generate</GenerateButton>
          </MemeForm>

          <MemeContainer data-testid="meme" bgImage={generatedMeme.imageUrl}>
            <MemeText fontSize={generatedMeme.fontSize}>
              {generatedMeme.topText}
            </MemeText>
            <MemeText fontSize={generatedMeme.fontSize}>
              {generatedMeme.bottomText}
            </MemeText>
          </MemeContainer>
        </ContentLayout>
      </PageContainer>
    )
  }
}

export default MemeGenerator
