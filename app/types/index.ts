export interface MainImageType {
	fields: {
		title: string;
		description: string;
		file: {
			url: string;
			details: {
				size: number;
				image: { width: number; height: number };
			};
			fileName: string;
			contentType: string;
		};
	};
}
// Block type for component lookup
export interface Block {
  sys: {
    contentType?: {
      sys: {
        id: string;
      };
    };
    id: string;
  };
  fields: {
    title?: string;
    image?: MainImageType;
    text?: any;
    secondText?: string;
    type?: string;
  };
}

// Component props interfaces
export interface HeroProps {
  title: string;
  image: MainImageType;
  type: string;
}

export interface ContentProps {
  title: string;
  image: MainImageType;
  text: any;
  secondText: string;
} 