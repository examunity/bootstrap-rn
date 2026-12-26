import type { CaseFile } from '../types';
import alert from './alert';
import badge from './badge';
import breadcrumb from './breadcrumb';
import buttons from './buttons';
import card from './card';
import close from './close';
import dropdown from './dropdown';
import forms from './forms';
import layout from './layout';
import listGroup from './listGroup';
import modal from './modal';
import nav from './nav';
import navbar from './navbar';
import offcanvas from './offcanvas';
import pagination from './pagination';
import popover from './popover';
import progress from './progress';
import spinner from './spinner';
import toast from './toast';
import tooltip from './tooltip';
import type_ from './type';
import utilities from './utilities';

const caseFiles: Record<string, CaseFile> = {
  alert,
  badge,
  breadcrumb,
  buttons,
  card,
  close,
  dropdown,
  forms,
  layout,
  listGroup,
  modal,
  nav,
  navbar,
  offcanvas,
  pagination,
  popover,
  progress,
  spinner,
  toast,
  tooltip,
  type: type_,
  utilities,
};

export default caseFiles;
