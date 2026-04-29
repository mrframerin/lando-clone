import type { ReactNode } from "react";
import type { HomeData } from "../home.types";

const HELMET_PATH =
  "M.4 27.6s3 .9 6.1 5.9c-.4-1.1-.6-2.2-.8-3.4C1.5 27.8 1.1 25.7.8 22c.2 1 3.2 2.4 3.6 4 .4 1.3.8 2.5 1.3 3.1 0-1-.1-2 0-3v-.5c-1.3-1.1-4.3-4.3-3.5-9.1.5 1.2 3 1.6 3.7 7.4.2-1.1.5-2.1.8-3.2C5.5 19.2 3.5 15 5.6 7.9c.3 1.2 2.5 5.7 2 8.3-.2.8-.2 1.7-.3 2.6 0-.2.1-.4.2-.6.3-.9.7-1.8 1.2-2.7 0-1.4-.2-2.8-.8-4.1-.3-.6-.4-1.3-.4-2s.4-1.3.8-1.8c.6-.8.8-2.8.8-2.8s2.2 3.4 0 9.8c.4-.7.9-1.5 1.4-2.1.4-1 .4-2 .2-3.1-.4-1.8-.7-4.5 2.2-7.7-.3 1.5.4 4.2-.1 6-.4 1.3-.9 2.6-1.5 3.8.5-.6 1.1-1.2 1.7-1.8.3-1 .2-2.5.8-4.9.7-2.9 2.2-3.3 2.8-4.8.5 3.3-1 6.7-2.4 8.6l.4-.3c.4-.3.8-.6 1.1-1 .4-1.8 1.2-3.5 2.4-5 .8-.9 2.7-1.4 3-2.2-.3 3.3-2.3 5.1-4 6.3.9-.5 1.9-.7 2.9-.7s2 .4 2.8 1c0 0-2.2 1.3-3.7 1.1-1.5-.2-2.1-.5-3-.2-.3.3-.7.6-1.1.9 2.2-.6 4.8 1 5.8 2-1.9.9-3.5.3-4.3-.6-.7-.7-1.8-.4-2.3-.8-.7.6-1.3 1.2-2 1.8-.7.7-1.3 1.5-1.9 2.4 1.4-1.3 3.7-2.7 6-2.2-.3.9-1.8 2.5-3.4 3.1-1.4.4-2.7.4-3.6.9-.6 1-1 2.1-1.4 3.3 2.1-3.1 6.3-3.9 7.3-3.7 0 0-2 .9-2.4 2.4-.5 1.6-2.2 2.1-3.6 2.2-.7.1-1.4.5-1.9 1-.4 1.4-.8 2.9-1 4.4 1.9-6.5 6.4-5.5 6.4-5.5-.6.3-1 .9-1.2 1.5-.4 1.1-.9 2-2.6 3.2-1.2.8-2.2 2.1-2.7 3.5 0 1.8.4 3.5.9 5.2-.3-2.2-.2-5.2 1.4-7.4-.2 1.5 1.5 4.1 1.1 5.9-.3 1.5-1.4 3.4-1.2 4.8.2.4.4.8.6 1.1 0-1 .5-2.3.5-3.3.3.9.2 3 .2 4.4.5.8 1.1 1.5 1.7 2.2-1.3-2.4-1.4-6-.4-9 1 1.5 2.1 4.4 1.8 6.4-.2 1.5 0 2.9.4 4.3l.3.3c.3.3.7.6 1 .8-1.5-2.1-1.3-5.3-1-6.7 1.8 2 3.3 6 3.2 8.1l1.2.6c1.6.7 3.4 1.1 5.1.6v.2l.1.2v.4c-1.8.5-3.8 0-5.5-.7l-1.8-.9c-1.1 1.1-3.4 1.8-4.8 1.4-1.3-.4-2.6-1.4-3.6-1.3 1.7-1.8 3.9-1.9 5.2-1.1 1.2.7 2 1 2.7.8-.8-.5-1.6-1.1-2.3-1.7l-.3-.3c-1.9.7-4 0-5.3-.8-1.5-.9-1.7-2.6-2.8-3.5 3.5-.1 5 1.4 5.6 2.3.5.7 1.2 1.3 2 1.5-1.1-1.1-2.1-2.2-2.9-3.5-.9-.2-3 0-4.1-1.5 1.5-.1 2.6 0 3.4.5-.2-.4-.4-.8-.6-1.1-1.1-.2-3.1 0-4.4-1.1-1.1-1.1-2.2-2.3-3.1-3.6 0 0 2.5.5 3.8 1.1-1.1-1-3.8-5.7-3.8-5.8ZM96.4 27.3s-3 1-6 6c.3-1.1.6-2.2.7-3.4 4.3-2.4 4.6-4.5 4.9-8.2-.2 1-3.1 2.5-3.6 4.1-.4 1.3-.8 2.5-1.2 3.2v-3.5c1.3-1.1 4.2-4.4 3.3-9.1-.4 1.2-3 1.6-3.6 7.5-.2-1.1-.5-2.1-.8-3.2 1.2-1.5 3.1-5.8.9-12.8-.3 1.2-2.4 5.7-1.9 8.3.2.8.3 1.7.3 2.6 0-.2-.1-.4-.2-.6L88 15.5c0-1.4.2-2.8.7-4.1.3-.6.4-1.3.3-2 0-.7-.4-1.3-.9-1.8-.6-.8-.9-2.8-.9-2.8s-2.1 3.5.2 9.8c-.4-.7-.9-1.4-1.5-2.1-.4-1-.5-2-.3-3.1.4-1.8.6-4.5-2.3-7.7.3 1.5-.4 4.2.2 6 .4 1.3.9 2.5 1.5 3.8-.5-.6-1.1-1.2-1.8-1.7-.3-1-.2-2.5-.8-4.9-.8-2.9-2.2-3.2-2.9-4.8-.4 3.3 1.1 6.7 2.5 8.6l-.4-.3-1.2-.9c-.4-1.8-1.3-3.5-2.5-5-.8-.9-2.8-1.3-3-2.2.3 3.3 2.4 5 4.1 6.3-.9-.5-1.9-.7-2.9-.6-1 0-2 .4-2.8 1 0 0 2.2 1.2 3.7 1 1.5-.2 2.1-.5 3-.2.3.3.7.6 1.1.9-2.2-.6-4.8 1.1-5.8 2.1 2 .9 3.5.2 4.3-.6.7-.7 1.7-.5 2.3-.9.7.6 1.4 1.1 2 1.8.7.7 1.3 1.5 1.9 2.3-1.4-1.2-3.7-2.6-6-2.1.3.9 1.8 2.5 3.5 3 1.4.4 2.7.4 3.6.8.6 1 1.1 2.1 1.5 3.2-2.2-3.1-6.4-3.7-7.4-3.6 0 0 2 .8 2.5 2.4.5 1.6 2.2 2 3.7 2.2.7 0 1.4.4 1.9 1 .5 1.4.8 2.9 1.1 4.4-2-6.4-6.5-5.4-6.5-5.4.6.3 1 .9 1.2 1.5.4 1.1.9 2 2.7 3.2 1.3.8 2.2 2 2.8 3.4 0 1.8-.3 3.5-.8 5.2.3-2.2.1-5.2-1.5-7.4.2 1.5-1.5 4.1-1 5.9.4 1.5 1.5 3.4 1.3 4.8l-.6 1.2c0-1-.5-2.3-.5-3.3-.3.9-.1 3-.2 4.4-.5.8-1 1.5-1.6 2.2 1.2-2.5 1.3-6 .2-9-1 1.5-2 4.5-1.7 6.5.2 1.5.1 2.9-.3 4.3l-.3.3c-.3.3-.7.6-1 .9 1.5-2.2 1.2-5.3.9-6.7-1.8 2-3.2 6-3 8.1-.4.2-.8.4-1.1.6-1.6.7-3.4 1.2-5.1.7v.8c1.9.5 3.8 0 5.5-.8.6-.3 1.2-.6 1.8-1 1.1 1.1 3.5 1.7 4.8 1.3 1.3-.4 2.6-1.5 3.6-1.4-1.7-1.7-4-1.8-5.2-1-1.1.7-1.9 1.1-2.7.8.8-.5 1.6-1.1 2.3-1.8l.3-.3c1.9.6 4 0 5.3-.9 1.4-.9 1.7-2.6 2.8-3.6-3.5 0-4.9 1.5-5.5 2.4-.5.7-1.2 1.3-2 1.5 1.1-1.1 2-2.3 2.9-3.5.9-.2 3-.1 4.1-1.6-1.5-.1-2.6 0-3.4.5l.6-1.2c1.1-.2 3.1 0 4.4-1.2 1.1-1.1 2.1-2.3 3-3.6 0 0-2.5.5-3.7 1.2 1.1-1 3.7-5.8 3.7-5.9ZM67.3 20.4zM67.2 20.8zM67.3 20.4zM67.3 20.4zM67.2 20.8zM68.4 33.8c.1-.7.3-1.4.4-2.3 1.1-6.1.4-11.8-2-17-2.9-6.2-9.3-12.9-18.3-13.1-9.1 0-15.6 6.4-18.7 12.6-2.6 5.1-3.4 10.8-2.4 17 .1.9.3 1.6.4 2.3 0 .5.1.9.3 1.4.1.6.3 1.2.4 1.7v.2c.1.5.3 1 .4 1.5.3 1 .5 1.5.8 1.9 0 .2.2.4.3.7l.3.9v.3c0 .3.1.5.2.8 0 1.4.7 2.2 1.5 3.3.9 1.1 1.6 1.3 2.9 1.5.9.1 1.4.2 3 .6l2 .4c2.3.8 4.6 1.3 7.9 1.3h.4c3.1 0 5.2-.4 7.5-1.1s1.9-.4 1.9-.4c1.6-.3 2.2-.4 3.1-.5 1.3-.2 2-.3 3-1.5.9-1 1.5-1.8 1.6-3.2.1-.3.2-.5.3-.8V42c0-.4.2-.7.3-.9.1-.3.2-.5.3-.7.3-.5.5-.9.8-1.9.1-.5.3-1 .4-1.5v-.2c.1-.5.3-1.1.4-1.7.2-.4.3-.9.3-1.4Zm-1-.2v.2c0 .3-.1.6-.2.9-.4 1.2-1.6 2.1-3.5 2.8.1-.3.2-.6.3-1 .4.1.9.2 1.4-.1.3-.2.4-.5.6-.8.1-.3.2-.6.3-1 .2-.7.3-1.7.6-2.8 0 .2 0 .4.2.6.1.2.3.2.5.3 0 .3-.1.7-.2 1ZM47.9 46.5c-7.3 0-13.6-1.7-16.1-4.1.1-.1.3-.3.6-.4 4.8 2.5 12.5 2.8 15.4 2.9h.7c3.3 0 10.4-.3 14.9-2.5.3.1.5.3.6.4-2.6 2.3-8.9 3.8-16.1 3.7ZM28.7 33.3v-.2c0-.3-.1-.6-.2-1 .4 0 .6-.4.7-.8.2.8.3 1.5.4 2 .2 1.4.4 2.2 1 2.6.3.2.6.3.8.3h.5c0 .3.1.7.2 1-1.9-.7-3-1.7-3.4-2.9 0-.3-.1-.6-.2-.9Zm1.8-18.5c.2-.2.4-.4.6-.5-.4.6-.9 1.3-1.2 2 .2-.5.4-.9.6-1.4Zm35.6.5c.2.5.4 1 .6 1.4-.4-.7-.8-1.4-1.2-2 .2.2.4.3.6.6ZM68 30.4h-.2c-.2 0-.5 0-.6.3.2-.9.4-1.5.5-1.9.2-.6.3-.8.5-.9 0 .9-.2 1.8-.3 2.8Zm-4.6 10.9h-.1c-.3-.1-.7-.2-1.1-.3 1.4-.4 2.6-.9 3.4-1.5-.5.7-1.3 1.3-2.3 1.8Zm-29.4.4c1.2-.2 2.5-.2 2.6-.2 3 .5 6.8.9 11.4.9h1.3c4.2 0 7.6-.3 10.4-.8 0 0 1.1.2 2.3.4-3.7 1.4-9.1 2-14 1.9-4.9 0-10.3-.7-13.9-2.2Zm-3.7-2.6c.9.6 2 1.2 3.4 1.6-.4 0-.8.1-1.1.2h-.1c-.9-.5-1.7-1.2-2.2-1.9Zm17.6 2.3c-10.6-.1-17.1-1.8-18.4-4.7 1.2.9 3 1.6 5.4 2.1 3.9.8 8.9.9 12.9.9h3.9c3.2 0 6.6-.1 9.5-.6 2.4-.4 4.2-1.1 5.4-2-1.4 2.9-8 4.4-18.6 4.2ZM33 35.3c0-.1 0-.3.4-.4.6-.1 1.1-.2 1.6-.2.6 0 1-.1 1.5-.3.4-.2.7 0 .7 0h.1v.8c0 .1-.1.3-.1.5v1c-.2.2-.2.2-1.1.2h-.3c-.7 0-1 .1-1.3.3-.2 0-.3.2-.6.2-.5 0-.7-1.3-.8-2.1Zm30.1.4Zm0 0Zm-4.1-1Zm-11 3.4v.5-.5s-.9 0-3.7-.4c.1-.1.2-.2.3-.4.4-.6 0-1.8 0-2 0-.1 0-.2-.2-.3 1 0 2.2 0 3.5.1h3.6s-.1.2-.2.3c0 .2-.5 1.4-.1 1.9.1.3.2.4.3.5-2.8.3-3.7.3-3.7.3Zm-7-2.6c.6.1 1.3.3 2.1.4h.3v.4h-.2c-.8-.1-2.3-.6-3.2-1.1.3 0 .7.1 1 .2Zm11.7 1v-.4h.3c.8 0 1.5-.2 2.1-.3.4 0 .7-.1 1-.2-.9.4-2.4.9-3.2 1h-.2Zm-16.8 1.4c.9 0 1.4 0 1.9-.6.2-.3.3-.6.3-.8 1.3.9 3.6 1.7 5.6 2.1-2.7 0-5.5-.3-8-.7h.2Zm22-1.1c0 .3 0 .6.3.8.5.6 1 .6 1.9.6h.2c-2.5.4-5.3.5-8 .5 2-.3 4.3-1.1 5.7-2Zm2.2.4c-.8 0-.9 0-1.1-.2-.1-.2 0-.4 0-.7V36c0-.2 0-.4-.1-.5s0-.1 0-.3v-.4h.7c.4.2.9.3 1.4.3.5 0 1 .1 1.7.3.3 0 .3.2.4.2v.1c-.1.8-.4 2.1-.8 2.1-.3 0-.4 0-.6-.2-.3-.2-.6-.3-1.3-.3h-.3Zm5.1-2.9v.4c-.3.3-.5.4-.5.4 0-.4-.4-1-1.6-1.3-.7-.2-1.3-.3-1.7-.3-.5 0-.8 0-1.1-.2-.6-.3-1.1-.2-1.4 0L58 33h-.2s-2.4.8-9.6.7c-7.3 0-9.5-.9-9.6-.9h-.2l-.9.2c-.3-.1-.8-.2-1.4 0-.3.1-.7.2-1.1.2-.5 0-1.1 0-1.8.3-1.1.3-1.5.9-1.6 1.3 0 0-.2 0-.5-.4 0-.3-.1-.7-.2-1.1-.1-.7-.3-1.5-.5-2.4-.1-.6-.3-1.1-.4-1.5-.4-1.6-.5-2.3-1.2-2.8-.4-.3-.2-1.3 0-2v-.2c.2-1.1.3-1.8.3-2.6 0-.7.2-1.4.2-1.4V20c0-.2-.1-.4-.2-.5.6 0 .6 0 .7.3v.4c0 .6.2 1.2.4 2.2.3 1.2.7 1.2 3.4 1.1h1c3.8-.2 6.2-.2 13.5 0 7.6 0 10.1.1 13.9.4.9 0 1.6.1 2.2.1h1.2c.3 0 .6-.2.8-.4.2-.2.2-.5.3-.7.3-1.1.4-1.9.5-2.5v-.2h.6v2.1c0 .8 0 1.5.2 2.6 0 .5.2 1 .2 1.5 0 .4-.1.6-.2.7-.5.3-.7.8-.9 1.4-.2.6-.4 1.5-.7 2.8-.4 1.3-.6 2.4-.7 3.2Zm-37-4.4c-.1-.9-.2-1.8-.2-2.8.4.3.5.7.8 2.2 0 .2.1.5.2.7 0 0 0-.1-.1-.1-.2-.1-.3-.2-.5-.2h-.2ZM52.5 6.2c-.4.7-.8 1.5-1.1 2.3-1-.2-1.9-.3-3-.3-1 0-2 0-3 .2-.3-.8-.7-1.6-1.1-2.3 1.3-.3 2.7-.5 4.1-.5 1.4 0 2.7.2 4.1.6Zm-4.3 3h.2c.9 0 1.8.1 2.6.2-.3.8-.6 1.7-.8 2.6h-3.6c-.2-.9-.5-1.7-.8-2.6.8-.1 1.6-.2 2.4-.2Zm17.5 11.4c-1.4-2-3.2-3.8-5.3-5.1.3-.3.6-.6.9-.8 1.9 1.8 3.4 3.9 4.4 5.8ZM49.9 13c-.2.7-.3 1.5-.5 2.2h-2.2c-.1-.8-.3-1.5-.4-2.2h3.1Zm-1.6 3.2h1c-.1.7-.2 1.4-.3 2.2h-1.4c0-.7-.1-1.5-.2-2.2h1Zm15.3 5.9c-1.4-1-3.1-1.9-5.3-2.5.1-.5.3-1 .5-1.5 2.1.9 3.8 2.3 5.2 4h-.4Zm-15.5-.5h-.4c0-.8 0-1.5-.1-2.3h1.2c0 .7-.1 1.5-.2 2.3H48Zm-8.6-.1c0-.5-.1-1-.2-1.4 1.2-.3 2.6-.4 4.3-.6.1.7.2 1.3.3 2.1h-4.3Zm-1 0h-3.7c1-.5 2.1-1 3.5-1.3 0 .4.1.8.2 1.2Zm6.3.1c0-.7-.2-1.4-.3-2.1h2c0 .7 0 1.5.1 2.2h-1.9Zm5.1-2.2c.7 0 1.4 0 2 .1l-.3 2.1h-1.9c0-.8.1-1.5.2-2.2Zm3 .2c1.6.2 3 .4 4.2.7 0 .5-.2.9-.2 1.4h-4.3c0-.7.2-1.4.3-2Zm5.2.9c1.3.4 2.5.9 3.5 1.4-.9 0-1.9-.1-3.1-.2h-.6c0-.4.1-.8.2-1.2Zm-.7-1.2c-1.2-.3-2.6-.5-4.3-.7.2-.7.3-1.4.5-2 1.6.2 3 .6 4.3 1.1-.2.5-.4 1-.5 1.6Zm-5.3-.8c-.7 0-1.4 0-2.1-.1 0-.7.2-1.5.3-2.1.8 0 1.6.1 2.4.2-.2.7-.4 1.3-.5 2.1Zm-5.6-.1h-2.1c-.1-.7-.3-1.4-.5-2.1.8 0 1.6-.1 2.4-.1 0 .7.2 1.4.2 2.1Zm-3.1.1c-1.6.1-3.1.3-4.3.6-.1-.6-.3-1.1-.5-1.6 1.3-.5 2.7-.8 4.3-1 .2.6.3 1.3.5 2Zm-5.3.8c-2.2.6-3.9 1.4-5.4 2.4h-.4c1.4-1.7 3.2-3 5.3-3.9.2.4.3.9.5 1.5Zm21.2-2.1c.2-.3.4-.6.5-.9 2.3 1.5 4.2 3.4 5.6 5.8v.2c-1.6-2.2-3.6-3.9-6.1-5Zm-1-.4c-1.3-.5-2.8-.9-4.4-1.1.2-.6.5-1.2.8-1.7 1.5.5 2.9 1.1 4.2 1.8-.2.3-.4.7-.6 1ZM53 15.5c-.8-.1-1.7-.2-2.6-.2.1-.8.3-1.5.5-2.2 1 .1 1.9.3 2.9.5-.3.6-.5 1.2-.8 1.9Zm-6.8-.3c-.9 0-1.7 0-2.6.2-.2-.7-.5-1.3-.7-1.9.9-.2 1.9-.4 2.9-.5.2.7.3 1.4.4 2.2Zm-3.6.3c-1.6.2-3.1.6-4.4 1-.2-.4-.4-.7-.6-1.1 1.3-.7 2.8-1.3 4.3-1.7.3.6.5 1.2.7 1.8Zm-5.3 1.4c-2.6 1.1-4.6 2.7-6.2 4.9v-.2c1.5-2.3 3.4-4.2 5.8-5.6.2.3.4.6.5.9Zm22.3-2c-1.4-.8-2.8-1.5-4.4-1.9.4-.6.8-1.2 1.2-1.7 1.5.8 2.9 1.7 4.1 2.8-.3.3-.7.6-1 .9Zm-5.4-2.2c-1-.3-2-.5-3.1-.6.2-.9.5-1.7.8-2.5 1.2.3 2.4.7 3.5 1.2-.5.6-.9 1.2-1.3 1.9Zm-8.7-.7c-1.1.1-2.1.3-3.1.5-.4-.7-.8-1.3-1.2-1.9 1.1-.5 2.3-.8 3.6-1.1.3.8.5 1.6.8 2.5Zm-4.1.8c-1.6.5-3 1.1-4.4 1.8-.3-.4-.6-.7-.9-.9 1.3-1 2.7-1.9 4.2-2.7.4.5.8 1.1 1.2 1.8Zm-5.3 2.4c-2.1 1.3-3.9 3-5.4 5 1-2 2.6-4 4.5-5.7.3.2.6.5.9.8ZM66.7 19h-.2c-.1 0-.2.1-.3.2-1-1.7-2.3-3.5-3.9-5h.2c.4-.1.9-.2 1.3-.1 1.1 1.5 2.1 3.1 3 4.9Zm-4.6-5.8c-.2 0-.5.2-.7.3-1.3-1.1-2.7-2.2-4.3-3 .5-.5 1-.9 1.6-1.3 1.5 1.1 2.9 2.4 4.2 3.9-.3 0-.5 0-.8.2ZM56.2 10c-1.2-.6-2.5-1-3.8-1.3.3-.8.7-1.5 1.1-2.2 1.5.5 3 1.2 4.4 2.1-.6.4-1.1.9-1.6 1.5Zm-2.3-4.4c.4-.6.7-1.1 1.1-1.7 1.9.8 3.6 2 5.1 3.3-.5.2-1 .5-1.5.8-1.5-1-3.1-1.8-4.8-2.3Zm-.9-.3c-1.5-.4-3-.6-4.5-.7-1.5 0-3.1.2-4.6.5-.4-.6-.7-1.2-1.1-1.8 1.8-.6 3.7-.9 5.7-.9s3.9.4 5.7 1.1L53 5.3Zm-10.1.2c-1.7.5-3.3 1.3-4.8 2.2-.5-.3-.9-.6-1.5-.8 1.5-1.3 3.2-2.4 5.2-3.2.4.6.8 1.2 1.1 1.8Zm.5.9c.4.7.7 1.5 1 2.2-1.3.3-2.6.7-3.8 1.2-.5-.6-1-1.1-1.6-1.5 1.4-.8 2.9-1.5 4.4-1.9Zm-3.8 3.9c-1.6.8-3.1 1.8-4.4 2.9-.2-.1-.4-.2-.7-.3-.3 0-.5-.1-.8-.2C35 11.2 36.5 10 38 8.9c.6.4 1.1.9 1.5 1.4Zm-5.4 3.5h.2c-1.7 1.5-3 3.2-4.1 4.9-.1-.1-.3-.2-.5-.3.9-1.8 1.9-3.4 3.1-4.9.4 0 .9 0 1.3.2Zm-2.8 27.6s-.2.1-.2.2v-.4c.1 0 .2.2.3.2Zm33.3.7-.2-.2c.1 0 .2-.2.4-.2v.4Zm.4-28.8c-.3-.1-.5-.2-.8-.3-1.4-1.7-2.9-3.3-4.6-4.5.4-.2.9-.4 1.4-.6 1.7 1.6 3 3.5 4.1 5.4ZM35.8 7.6c.5.2.9.4 1.4.7-1.7 1.2-3.3 2.7-4.7 4.4-.3 0-.6.1-.8.2 1.1-1.9 2.5-3.7 4.2-5.3Zm-2.9 38.1c.6.4 1.2.7 1.9 1-.9-.1-1.3-.3-1.9-1Zm15 3.4c-4.1 0-6.5-.7-9.5-2l-.9-.4c-2.2-.9-3.6-1.5-4.7-2.4 3.2 1.9 8.8 3.2 15.2 3.2h.7c6.1 0 11.5-1.1 14.6-2.9-1.1.9-2.5 1.5-4.8 2.3l-.9.4c-3.1 1.2-5.5 1.8-9.6 1.8Zm13-2.1c.7-.3 1.4-.6 1.9-1-.6.7-1.1.8-1.9 1Z";

function NavBrandSvg() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 176 116" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 113.133V0h3.44L53.44 80.347V0h38.933v46.933h2.987L122.667 0H176l-37.333 54.453 37.706 58.667h-53.786L95.68 65.493h-3.307v47.64H50.307L38.933 96.267V113.2H0v-.067Zm38.933-31.04V48.213L19.907 19.28H19.2l.707 28.92v31.32h19.026v2.573Zm72.534 0V48.213L130.493 19.28h-.707l.707 28.92v31.32h-19.026v2.573h-.013Z" fill="currentColor" />
    </svg>
  );
}

function StoreIconSvg() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.5 14.45">
      <path d="M4.92 14.45c-.64 0-1.24-.12-1.82-.36-.57-.24-1.07-.57-1.48-.99-.41-.41-.74-.91-.98-1.49-.24-.58-.36-1.19-.36-1.82V4.23c0-.53.18-.97.53-1.33.36-.36.8-.53 1.33-.53h.58V2.2c0-.61.11-1.05.33-1.32.22-.28.63-.53 1.22-.77v4.26c0 .13-.05.25-.14.34s-.21.14-.34.14h-1.6c-.15 0-.28.05-.39.16s-.16.24-.16.39v4.4c0 .75.26 1.39.78 1.91.52.52 1.16.78 1.91.78h5.35c.75 0 1.39-.26 1.91-.78.52-.52.78-1.16.78-1.91v-4.4c0-.15-.05-.28-.16-.39-.11-.11-.24-.16-.39-.16h-1.6c-.13 0-.25-.05-.34-.14-.09-.09-.14-.21-.14-.34V.12c.59.24 1 .49 1.22.77.22.28.33.72.33 1.32v.16h.58c.53 0 .97.18 1.33.53.36.36.53.8.53 1.33v5.56c0 .64-.12 1.24-.36 1.82-.24.58-.57 1.08-.99 1.49-.41.41-.91.74-1.49.99-.58.24-1.18.36-1.82.36H4.92Zm1.34-8.62c-.24 0-.44-.08-.6-.25-.17-.17-.25-.37-.25-.6V.85c0-.24.08-.44.25-.6C5.83.08 6.03 0 6.26 0h2c.24 0 .44.08.6.25.17.17.25.37.25.6v4.12c0 .24-.08.44-.25.6-.17.17-.37.25-.6.25h-2Z" fill="currentColor" />
    </svg>
  );
}

function MenuUnderline({ strokeWidth }: { strokeWidth: string }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 412 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 2h73.539c5.858 0 11.47 2.35 15.58 6.525l8.565 8.7a21.863 21.863 0 0 0 15.58 6.525h72.678c6.045 0 11.82-2.503 15.954-6.914l6.485-6.922A21.865 21.865 0 0 1 224.336 3h76.752a21.864 21.864 0 0 1 16.806 7.88l4.362 5.24A21.864 21.864 0 0 0 339.063 24H412" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

function HelmetPlaceholderSvg() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 97 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={HELMET_PATH} fill="currentColor" />
    </svg>
  );
}

function TouchUnlockSvg() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.5 16.32">
      <g>
        <path d="M4.9 15.32c-.37 0-.73-.07-1.07-.2s-.65-.34-.92-.61L.12 10.58a.747.747 0 0 1 .2-1.02l1.17-.8c.22-.22.52-.22.81-.13L2.27.77c0-.22.08-.4.23-.55S2.84 0 3.05 0s.39.07.54.22c.14.15.22.33.22.55v10.22s.02 1.13.02 1.55.28 1.26 1.08 1.26h4.78c.61 0 1.14-.2 1.57-.61.49-.47.73-1.15.73-1.83V7.15c0-.22.08-.4.23-.55s.34-.22.55-.22.39.07.54.22c.14.15.22.33.22.55v4.34c0 1.07-.37 1.98-1.11 2.72s-1.65 1.11-2.72 1.11H4.9Z" fill="currentColor" />
        <path d="M5.51 7.92V3.83c0-.22.08-.4.23-.55.15-.14.34-.22.55-.22s.39.07.54.22c.14.15.22.33.22.55v4.09H5.51ZM8.73 7.92V5.11c0-.22.08-.4.23-.55s.34-.22.55-.22.39.07.54.22c.14.15.22.33.22.55v2.81H8.73Z" fill="currentColor" />
      </g>
    </svg>
  );
}

function TouchLockSvg() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8.51 8.51">
      <g>
        <path d="M7.89 7.89.63.63M.63 7.89 7.89.63" stroke="currentColor" strokeWidth="0.17rem" />
      </g>
    </svg>
  );
}

function NextRaceOutlineSvg() {
  return (
    <svg width="119" height="244" viewBox="0 0 119 244" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M118.5 6v232a5.5 5.5 0 0 1-5.5 5.5H6A5.5 5.5 0 0 1 .5 238V25A5.5 5.5 0 0 1 6 19.5h46.346c4.695 0 9.167-2 12.297-5.498l7.46-8.337A15.5 15.5 0 0 1 83.653.5H113a5.5 5.5 0 0 1 5.5 5.5Z" stroke="currentColor" />
    </svg>
  );
}

function MenuImage({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <div className="nav-menu-img-w">
      <img src={src} loading="lazy" alt={alt} className="menu-img-top" />
      <div className="menu-img-blends-w">
        <div className="menu-img-blend-1" />
        <div className="menu-img-blend-2" />
        <div className="menu-img-blend-3" />
        <img src={src} loading="lazy" alt={alt} className="menu-img-no-blend" />
      </div>
    </div>
  );
}

type HomeComponentProps = {
  data: HomeData;
};

export function HomepageChromeNative({ data }: HomeComponentProps) {
  return (
    <>
      <div data-nav-wrap="" data-nav-theme="light" className="nav">
        <div className="nav-inner">
          <a title="Lando Home" data-nav-group="brand" href="/" aria-current="page" className="nav-brand-link w-inline-block w--current">
            <div className="nav-brand w-embed">
              <NavBrandSvg />
            </div>
          </a>
          <div data-nav-group="btns" className="btn-layout is-nav">
            <a data-theme="lime" data-anim="text-hover" href={data.chrome.storeHref} target="_blank" className="btn-w is-nav w-inline-block">
              <div className="btn-inner">
                <div className="btn-icon-w">
                  <div className="btn-icon-svg is-large w-embed">
                    <StoreIconSvg />
                  </div>
                </div>
                <div className="btn-inner-text-w is-nav">
                  <div split-text="chars" className="btn-text is-nav is-sm">Store</div>
                </div>
              </div>
            </a>
            <button data-nav-ham="" tabIndex={0} title="Open / Close Menu" className="nav-ham">
              <div className="nav-rive-w w-embed">
                <canvas data-rive-nav-hamburger="" data-rive-artboard="hamburger" data-rive-state-machine="hamburger" data-rive-fit="contain" />
              </div>
            </button>
          </div>
          <div className="page-ln4-pos">
            <a title="Go to home" href="/" aria-current="page" className="nav-middle w-inline-block w--current">
              <div className="page-ln4-svg w-embed">
                <canvas data-rive-ln4="" />
              </div>
              <div screen-reader="">Go to home</div>
            </a>
          </div>
        </div>
        <div data-nav-m="" className="nav-menu-w">
          <div className="nav-menu-inner c">
            <div className="nav-menu-grid">
              <div className="nav-menu-images-w">
                <div className="nav-menu-images-track">
                  <div className="nav-menu-images-col">
                    <div data-nav-img="1"><MenuImage src={data.navMenuImages[0].src} alt={data.navMenuImages[0].alt} /></div>
                    <div data-nav-img="3"><MenuImage src={data.navMenuImages[1].src} alt={data.navMenuImages[1].alt} /></div>
                  </div>
                  <div className="nav-menu-images-col">
                    <div data-nav-img="2"><MenuImage src={data.navMenuImages[2].src} alt={data.navMenuImages[2].alt} /></div>
                    <div data-nav-img="5"><MenuImage src={data.navMenuImages[4].src} alt={data.navMenuImages[4].alt} /></div>
                    <div className="display-none">
                      <div data-nav-img="4"><MenuImage src={data.navMenuImages[3].src} alt={data.navMenuImages[3].alt} /></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="nav-menu-links-w">
                <div className="nav-menu-spacer" />
                <div className="nav-menu-links-col">
                  <div className="nav-menu-links-list">
                    {data.navLinks.map((link) => (
                      <a
                        key={link.label}
                        data-anim="text-hover"
                        href={link.href}
                        aria-current={link.current ? "page" : undefined}
                        className={`nav-menu-link-w w-inline-block${link.current ? " w--current" : ""}${link.hidden ? " display-none" : ""}`}
                      >
                        <div split-text="chars" className="text-nav-link">{link.label}</div>
                        <div className="nav-menu-link-current-svg w-embed">
                          <MenuUnderline strokeWidth={link.strokeWidth} />
                        </div>
                      </a>
                    ))}
                  </div>
                  <div className="nav-helmet-rive-w">
                    <div className="base-helmet-rive-w">
                      <div data-rive-placeholder="" className="base-helmet-rive w-embed">
                        <HelmetPlaceholderSvg />
                      </div>
                      <div className="base-helmet-rive w-embed">
                        <canvas data-rive-nav-object="" data-rive-file="reef" data-rive-artboard="helmet-reef" data-rive-state-machine="helmet-reef_scroll" data-rive-color-input="color_green-off-white-2" data-rive-fit="contain" />
                      </div>
                    </div>
                    <div data-nav-link-highlight="" split-text="lines" className="text-eyebrow">{data.chrome.navHelmetLabel}</div>
                  </div>
                </div>
                <div className="nav-menu-social-w">
                  <a data-nav-link-highlight="" data-anim="text-hover" href={`mailto:${data.chrome.businessEmail}`} className="text-link-w w-inline-block">
                    <div className="text-clip-w"><div split-text="chars" className="btn-text">business enquiries </div></div>
                  </a>
                  <div className="callout-socials-links-layout">
                    {data.socialLinks.map((link) => (
                      <a key={link.label} data-nav-link-highlight="" data-anim="text-hover" href={link.href} target="_blank" className="text-link-w w-inline-block">
                        <div className="text-clip-w"><div split-text="chars" className="btn-text">{link.label}</div></div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="nav-menu-bg" />
        </div>
      </div>
      <div data-mob-landscape="" className="mob-landscape-block">
        <div className="mob-landscape-rive w-embed"><canvas data-rive-mob-landscape="" /></div>
        <div className="text-title-reg-mona">{data.chrome.mobileLandscapeTitle}<br /><span className="text-title-reg-brier">{data.chrome.mobileLandscapeSubtitle}</span></div>
      </div>
      <div className="scroll-indicator"><div className="scroll-indicator-bar" /></div>
      <div className="top-marker" />
      <div className="transition-w" suppressHydrationWarning>
        <div className="transition-rive w-embed"><canvas data-rive-primary="" /></div>
        <div className="transition-btn" suppressHydrationWarning>
          <a data-btn-rive-rotate="false" data-anim="text-hover" data-btn-rive-hover="" data-theme="lime" data-wf--button-primary--variant="base" href="#" className="btn-w w-inline-block">
            <div className="btn-inner">
              <div className="btn-inner-text-w"><div split-text="chars" className="btn-text">{data.chrome.preloaderButtonText}</div></div>
            </div>
          </a>
        </div>
        <div className="js__embed w-embed w-script" />
      </div>
    </>
  );
}

type HomeHeroProps = HomeComponentProps & {
  children?: ReactNode;
};

export function HomepageHeroNative({ data, children }: HomeHeroProps) {
  return (
    <div data-start="hidden" overflow-clip="x" className="page-w homepage-shell">
      <main data-taxi="" className="main-w">
        <div data-page="home" data-taxi-view="" className="taxi-w">
          <div className="home-title-w">
            <h1 className="screen-reader">{data.hero.pageTitle}</h1>
            <h2 className="screen-reader">{data.hero.pageSubtitle}</h2>
          </div>
          <div data-designmode-white="" data-sticky-hero="track" data-gl-track="head" className="sticky-track home-hero">
            <div className="sticky-item home-hero">
              <section data-hero-animation-container="" className="s home-hero">
                <div className="c home-hero">
                  <div data-gl="head" data-sticky-hero="canvas" className="gl-canvas" />
                  <div className="home-hero-next-race-w">
                    <div className="home-hero-next-race-outline w-embed"><NextRaceOutlineSvg /></div>
                    <div className="home-hero-next-race-top"><div data-anim-high="right, lime" split-text="lines" className="text-eyebrow">{data.hero.nextRaceLabel}</div></div>
                    <div className="home-hero-next-race-row is-1 w-dyn-list">
                      <div role="list" className="nr-list w-dyn-items">
                        <div role="listitem" className="w-dyn-item">
                          <a href={data.hero.nextRace.href} className="home-hero-next-race-row w-inline-block">
                            <div className="home-hero-next-race-rive-w">
                              <div className="home-hero-next-race-rive w-embed">
                                <canvas data-rive-object="" data-rive-file="circuits" data-rive-artboard="circuits" data-rive-state-machine="circuits" data-rive-input-track={data.hero.nextRace.circuitInputTrack} data-rive-input-color="" data-rive-input-weight="" data-rive-fit="contain" data-rive-circuit-hover="" />
                              </div>
                            </div>
                            <div className="eyebrow-w gap0-25">
                              <div data-anim-high="right, lime" split-text="lines" className="text-eyebrow">{data.hero.nextRace.track}</div>
                              <div data-anim-high="right, lime" split-text="lines" className="text-eyebrow">{data.hero.nextRace.suffix}</div>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="home-hero-next-race-line" />
                    <div data-gl-helmet="hover" className="home-hero-next-race-row is-2">
                      <div className="base-helmet-rive-w">
                        <div className="base-helmet-rive w-embed">
                          <canvas data-rive-object="" data-rive-file="reef" data-rive-artboard="helmet-reef" data-rive-state-machine="helmet-reef_play" data-rive-input="" data-rive-instant-play="true" data-rive-fit="contain" data-rive-scrolltrigger-target="" data-rive-scrolltrigger-start="" data-rive-scrolltrigger-end="" />
                        </div>
                      </div>
                      <div className="eyebrow-w hero-next-race">
                        <div data-anim-high="right, lime" split-text="lines" className="text-eyebrow">{data.hero.heroTagline}</div>
                      </div>
                    </div>
                  </div>
                  <div className="home-hero-tablet-hero-text">
                    <div data-hero-anim="mob1" className="home-hero-tablet-text-w">
                      <img src={data.hero.mobileHeroTextSrc} loading="lazy" alt={data.hero.mobileHeroTextAlt} className="image" />
                    </div>
                    <div data-hero-anim="mob2" className="eyebrow-w hero-next-race">
                      <div data-anim-high="right, lime" split-text="lines,chars" className="text-eyebrow">{data.hero.heroTagline}</div>
                    </div>
                  </div>
                  <div data-home-swipe-wrap="" className="home-hero-touch-controls-w">
                    <button title="Toggle Swipe" data-home-swipe-toggle="" className="btn-w is-touch-swipe">
                      <div className="btn-inner is-touch-swipe">
                        <div className="btn-icon-w is-touch-swipe">
                          <div className="btn-rive-w is-touch-swipe is-unlocked w-embed"><TouchUnlockSvg /></div>
                          <div className="btn-rive-w is-touch-swipe is-locked w-embed"><TouchLockSvg /></div>
                        </div>
                      </div>
                    </button>
                    <div className="home-hero-touch-desc-w">
                      <div data-home-swipe-desc="unlocked" className="touch-desc-inner"><div className="text-eyebrow touch-desc">{data.hero.touchUnlockText}</div></div>
                      <div data-home-swipe-desc="locked" className="touch-desc-inner"><div className="text-eyebrow touch-desc">{data.hero.touchLockText}</div></div>
                    </div>
                  </div>
                </div>
              </section>
              <section className="s home-marquee">
                <div className="c is-marquee">
                  <div className="marqee-adv-layout">
                    <div className="marquee-adv-top-w">
                      <div className="marquee-adv-top-layout">
                        <div className="marquee-signature-w">
                          <div data-wf--c-home-hero-icon--variant="ln4" className="home-hero-logo-wrap">
                            <img src={data.hero.marqueeSignatureSrc} loading="eager" data-hero-anim="img" alt={data.hero.marqueeSignatureAlt} className="image is-home-marquee-sig-img w-variant-88b83061-c887-c094-eb94-cbb8cabca5e0 is-1" />
                            <img src={data.hero.marqueeLogoSrc} loading="eager" data-hero-anim="img" alt="" className="image is-home-marquee-sig-img w-variant-88b83061-c887-c094-eb94-cbb8cabca5e0 is-ln4-logo" />
                          </div>
                        </div>
                        <div className="eyebrow-w"><div split-text="chars" data-hero-anim="msg" className="text-eyebrow">{data.hero.marqueeMessage}</div></div>
                      </div>
                    </div>
                    <div className="marquee-gl-target-w">
                      <div data-sticky-hero="target" className="marquee-gl-target">
                        <div className="marquee-gl-rive-target">
                          <div className="marquee-gl-rive-w w-embed">
                            <canvas data-rive-object="" data-rive-file="signature" data-rive-artboard="signature" data-rive-state-machine="signature_scroll" data-rive-input="color_lime" data-rive-fit="contain" data-rive-scrolltrigger-target=".hero-rive-tracker" data-rive-scrolltrigger-start="top center" data-rive-scrolltrigger-end="bottom 80%" />
                          </div>
                        </div>
                      </div>
                      <div data-gl="carousel" className="gl-carousel" />
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <div data-nav-theme-target="dark" className="hero-nav-theme is-1" />
            <div data-nav-theme-target="light" className="hero-nav-theme is-2" />
            <div data-hero-rive-tracker="" className="hero-eyebrow-tracker" />
            <div data-hero-rive-tracker="" className="hero-rive-tracker" />
          </div>
          <section className="s">
            <div className="c">
              <div className="impact-content-w is-home">
                <div className="impact-icon-w">
                  <div className="base-helmet-rive-w">
                    <div data-rive-placeholder="" className="base-helmet-rive w-embed">
                      <HelmetPlaceholderSvg />
                    </div>
                    <div className="base-helmet-rive w-embed">
                      <canvas data-rive-object="" data-rive-file="reef" data-rive-artboard="helmet-reef" data-rive-state-machine="helmet-reef_play" data-rive-input="color_green-off-white-2" data-rive-fit="contain" data-rive-scrolltrigger-target="" data-rive-scrolltrigger-start="" data-rive-scrolltrigger-end="" />
                    </div>
                  </div>
                  <div data-anim-high="right, lime" split-text="lines" className="text-eyebrow">{data.hero.impactEyebrow}</div>
                </div>
                <div data-anim-high="right, lime-off" split-text="lines" className="text-impact-lg-mona" dangerouslySetInnerHTML={{ __html: data.hero.impactHtml }} />
              </div>
            </div>
          </section>
          {children}
        </div>
      </main>
    </div>
  );
}
