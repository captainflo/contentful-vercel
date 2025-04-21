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

export interface Block {
  sys: {
    id: string;
    contentType?: {
      sys: {
        id: string;
      };
    };
  };
  fields: {
    [key: string]: any;
    title?: string;
    image?: MainImageType;
    text?: any;
    secondText?: string;
    type?: string;
  };
}

export interface HeroProps {
  title?: string;
  type?: 'model-A' | 'model-B' | 'model-C' | string;
  image?: MainImageType;
  description?: any;
  cta?: CTA;
}

export interface ContentProps {
  title: string;
  image: MainImageType;
  text: any;
  secondText: string;
}

export interface HeaderTab {
  sys: {
    id: string;
    type: string;
  };
  fields: {
    label: string;
    link: string;
  };
}

export interface HeaderProps {
  navigation: {
    logo: any;
    linkLogo: any;
    tabs: HeaderTab[] | null;
  };
}

export interface NavItem {
  sys: {
    id: string;
    type: string;
    linkType: string;
  };
  fields: {
    name: string;
    link: string;
    subNavItems?: NavItem[];
  };
}

export interface NavItemsType {
  logo?: {
    fields?: {
      file?: {
        url?: string;
      };
    };
  };
  linkLogo?: string;
  items: NavItem[];
}

export interface CTA {
  sys?: {
    id: string;
    type: string;
  };
  fields: {
    text: string;
    link: string;
    variant?: 'primary' | 'secondary';
  };
} 