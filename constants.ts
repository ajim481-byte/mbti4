
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "파티에 초대받았다!",
    optionA: "사람 많은 게 에너지 충전! 바로 간다",
    optionB: "가고는 싶은데… 끝나고 집 생각부터 난다"
  },
  {
    id: 2,
    text: "새로운 아이디어가 떠올랐을 때",
    optionA: "“와 이거 대박인데?” 상상부터 확장",
    optionB: "“현실적으로 가능할까?” 구조부터 생각"
  },
  {
    id: 3,
    text: "친구가 고민을 털어놓는다",
    optionA: "감정부터 공감해준다",
    optionB: "해결 방법부터 정리해준다"
  },
  {
    id: 4,
    text: "여행 계획을 짤 때",
    optionA: "그때그때 느낌대로!",
    optionB: "일정표부터 만든다"
  },
  {
    id: 5,
    text: "카페에서 시간 보낼 때",
    optionA: "사람 구경 + 분위기 즐기기",
    optionB: "조용한 자리에서 혼자 집중"
  },
  {
    id: 6,
    text: "영화 엔딩을 보고 난 후",
    optionA: "“이 장면 의미가 뭐였을까?”",
    optionB: "“스토리가 논리적으로 맞네”"
  },
  {
    id: 7,
    text: "마감이 다가올 때",
    optionA: "압박 있어야 집중됨",
    optionB: "미리 끝내야 마음 편함"
  },
  {
    id: 8,
    text: "누군가 내 의견에 반대한다면",
    optionA: "왜 그렇게 느꼈는지 궁금",
    optionB: "근거가 뭔지 궁금"
  },
  {
    id: 9,
    text: "설명서를 볼 때",
    optionA: "일단 해보고 안 되면 본다",
    optionB: "처음부터 끝까지 읽는다"
  },
  {
    id: 10,
    text: "갑작스러운 약속 변경",
    optionA: "오히려 좋아 😆",
    optionB: "계획이 깨져서 스트레스 😵"
  },
  {
    id: 11,
    text: "팀 프로젝트에서 나는",
    optionA: "분위기 메이커",
    optionB: "정리·관리 담당"
  },
  {
    id: 12,
    text: "쉬는 날 최고의 선택은?",
    optionA: "사람 만나기 / 외출",
    optionB: "집콕 / 혼자만의 시간"
  }
];

export const SCORING_MAP = {
  EI: [0, 4, 10, 11], // 1, 5, 11, 12
  NS: [1, 5],         // 2, 6
  FT: [2, 7],         // 3, 8
  PJ: [3, 6, 8, 9]    // 4, 7, 9, 10
};
