import React, { useState } from "react";
import styled from "@emotion/styled";

const calculateSuccessRate = (stage) => {
  const currentStage = Math.min(20, Math.max(1, stage));
  const dropCount = Math.floor((currentStage - 1) / 2);
  const totalDrop = dropCount * 5;
  return 100 - totalDrop;
};

function ProbabilityButton({ onStageRead }) {
  const [stage, setStage] = useState(1);
  const [resultMessage, setResultMessage] = useState("");
  const currentRate = calculateSuccessRate(stage);

  const notifyParent = (newStage, resultType) => {
    setStage(newStage);
    if (onStageRead) {
      onStageRead({
        stage: newStage,
        result: resultType,
      });
    }
  };
  const handleProbabilityCheck = () => {
    const randomNumber = Math.random() * 100;
    if (randomNumber <= currentRate) {
      const newStage = stage + 1;
      notifyParent(newStage, "SUCCESS");
      const msg = `🎉 ${newStage}단계로 상승!`;
      setResultMessage(msg);
    } else {
      const newStage = 1;
      notifyParent(newStage, "FAILURE");
      const msg = `😭 앗 태초마을이야!`;
      setResultMessage(msg);
    }
    if (stage >= 20) {
      setResultMessage(`최고 단계(20단계)입니다.`);
      return;
    }
  };
  const handleSell = () => {
    if (stage === 1) {
      const msg = `1단계에서는 판매하지 못합니다.`;
      setResultMessage(msg);
    } else {
      notifyParent(1, "SELL");
      const msg = `판매되었습니다.`;
      setResultMessage(msg);
    }
  };
  return (
    <EnhanceDiv>
      <h1>현재 강화 단계: {stage}단계</h1>
      <h3>성공 확률: {currentRate}%</h3>

      <EnhanceButton onClick={handleProbabilityCheck} disabled={stage >= 20}>
        확률 체크 및 다음 단계 시도
      </EnhanceButton>

      <ResultText className="result-text">{resultMessage}</ResultText>
      <SellButton onClick={handleSell}>판매</SellButton>
    </EnhanceDiv>
  );
}

export default ProbabilityButton;

const EnhanceButton = styled.button`
  padding: 10px 20px;
  font-size: 18px;
  font-weight: bold;
  background-color: rgba(252, 51, 51, 1);
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: rgba(200, 51, 51, 1);
  }
  &:active {
    box-shadow: 0px 0px 5px rgba(0, 0, 0);
  }
`;

const EnhanceDiv = styled.div`
  width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid white;
  border-radius: 8px;

  display: flex;
  gap: 7px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const SellButton = styled.button`
  padding: 6px 10px;
  font-size: 15px;
  background-color: rgb(19, 19, 250, 1);
  font-weight: 500;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background-color: rgba(20, 20, 180, 1);
  }
  &:active {
    box-shadow: 0px 0px 5px rgba(0, 0, 0);
  }
`;

const ResultText = styled.p`
  font-size: 16px;
  font-weight: 500;
`;
