import type { CaseFile } from '../types';
import accordion from './accordion';
import alert from './alert';
import badge from './badge';
import breadcrumb from './breadcrumb';
import buttons from './buttons';
import card from './card';
import carousel from './carousel';
import close from './close';
import dropdown from './dropdown';
import floatingLabel from './floatingLabel';
import forms from './forms';
import grid from './grid';
import helpers from './helpers';
import images from './images';
import inputGroup from './inputGroup';
import layout from './layout';
import listGroup from './listGroup';
import modal from './modal';
import nav from './nav';
import navbar from './navbar';
import offcanvas from './offcanvas';
import pagination from './pagination';
import placeholders from './placeholders';
import popover from './popover';
import progress from './progress';
import range from './range';
import spinner from './spinner';
import table from './table';
import toast from './toast';
import tooltip from './tooltip';
import type_ from './type';
import utilities from './utilities';

const caseFiles: Record<string, CaseFile> = {
  accordion,
  alert,
  badge,
  breadcrumb,
  buttons,
  card,
  carousel,
  close,
  dropdown,
  floatingLabel,
  forms,
  grid,
  helpers,
  images,
  inputGroup,
  layout,
  listGroup,
  modal,
  nav,
  navbar,
  offcanvas,
  pagination,
  placeholders,
  popover,
  progress,
  range,
  spinner,
  table,
  toast,
  tooltip,
  type: type_,
  utilities,
};

export default caseFiles;
