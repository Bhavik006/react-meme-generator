import styled from 'styled-components'

export const PageContainer = styled.div`
  min-height: 100vh;
  padding: 32px 20px;
  background-color: #0b69ff;
  background-image: linear-gradient(135deg, #0b69ff 0%, #1e293b 100%);
  font-family: 'Open Sans', sans-serif;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Heading = styled.h1`
  margin: 0 0 28px;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-align: center;
`

export const ContentLayout = styled.div`
  width: 100%;
  max-width: 960px;
  background-color: #ffffff;
  color: #1e293b;
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.25);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const MemeForm = styled.form`
  display: flex;
  flex-direction: column;
`

export const FieldLabel = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 6px;
`

export const FieldInput = styled.input`
  height: 40px;
  padding: 0 12px;
  margin-bottom: 16px;
  border: 1.5px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
  color: #0f172a;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:focus {
    border-color: #0b69ff;
    box-shadow: 0 0 0 3px rgba(11, 105, 255, 0.15);
  }
`

export const FieldSelect = styled.select`
  height: 40px;
  padding: 0 12px;
  margin-bottom: 20px;
  border: 1.5px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
  color: #0f172a;
  background-color: #ffffff;
  outline: none;

  &:focus {
    border-color: #0b69ff;
    box-shadow: 0 0 0 3px rgba(11, 105, 255, 0.15);
  }
`

export const GenerateButton = styled.button`
  height: 42px;
  border: none;
  border-radius: 8px;
  background-color: #0b69ff;
  color: #ffffff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.05s ease;

  &:hover {
    background-color: #0956d1;
  }

  &:active {
    transform: translateY(1px);
  }
`

export const MemeContainer = styled.div`
  position: relative;
  width: 100%;
  min-height: 320px;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  overflow: hidden;
  background-color: #0f172a;
  background-image: ${props =>
    props.bgImage ? `url("${props.bgImage}")` : 'none'};
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px;
  box-sizing: border-box;
`

export const MemeText = styled.p`
  margin: 0;
  font-size: ${props => `${props.fontSize || 16}px`};
  font-weight: 700;
  color: #ffffff;
  text-align: center;
  word-break: break-word;
  text-shadow:
    -2px -2px 0 #000000,
     2px -2px 0 #000000,
    -2px  2px 0 #000000,
     2px  2px 0 #000000,
     0px  3px 6px rgba(0, 0, 0, 0.7);
`
