import "./App.css";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import React, { useState } from "react";
import { Global } from "@emotion/react";
import { GlobalTypographyStyle } from "./styles/typography";
import { GlobalResetStyle } from "./styles/reset";
import GetSwordImage from "./GetSwordImage";
import ProbabilityButton from "./Random";

function App() {
  const [currentStage, setCurrentStage] = useState(1);
  const [currentRate, setCurrentRate] = useState(100);
  const [resultStatus, setResultStatus] = useState("initial");
  const handleStageUpdate = (data) => {
    setCurrentStage(data.stage);
    setResultStatus(data.result);
    setCurrentRate(data.rate);
    console.log(
      `App.jsx 수신 : ${data.stage}단계, 성공 확률 : ${data.rate} 결과 ${data.result}`
    );

    setTimeout(() => {
      setResultStatus("initial");
    }, 500);
  };
  return (
    <ContainerDiv result={resultStatus}>
      <Global styles={GlobalTypographyStyle}></Global>
      <Global styles={GlobalResetStyle}></Global>

      <SwordImg
        src={GetSwordImage(currentStage)}
        alt={`Sword ${currentStage}`}
        result={resultStatus}
      />
      <SwordName>{currentStage}단계 검</SwordName>
      <EnhanceRate>성공 확률 {currentRate}%</EnhanceRate>
      <hr />
      <ProbabilityButton onStageRead={handleStageUpdate} />
    </ContainerDiv>
  );
}

export default App;

const ContainerDiv = styled.div`
  display: flex;
  gap: 10px;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  transition: background-color 0.1s ease-out, box-shadow0.1s ease-out;
  ${(props) => {
    if (props.result === "SUCCESS") {
      return `
        background-color: #a3faa3; 
            `;
    }
    if (props.result === "FAILURE") {
      return `
        background-color: #f7b7b7; 
            `;
    }
    return `
      box-shadow: none;
      background-color: #f7f7f7;
    `;
  }}
`;

const SwordImg = styled.img`
  width: 400px;
  height: 350px;
  overflow: hidden;
  border-radius: 30%;
`;

const SwordName = styled.h3`
  width: 120px;
  height: 45px;
  background-color: #e4e1e1ff;
  font-weight: 550;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const EnhanceRate = styled.h3`
  font: 15px;
  font-weight: 600;
`;
