import type { SVGProps } from "react";

type IconeProps = SVGProps<SVGSVGElement>;

function Icone(props: IconeProps) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" {...props} />
  );
}

function IconeTraco(props: IconeProps) {
  return (
    <Icone fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...props} />
  );
}

export function IconeFacebook(props: IconeProps) {
  return (
    <Icone {...props}>
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
    </Icone>
  );
}

export function IconeInstagram(props: IconeProps) {
  return (
    <Icone fill="none" stroke="currentColor" strokeWidth={2.2} {...props}>
      <rect x="1.6" y="1.6" width="20.8" height="20.8" rx="6" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="18" cy="6" r="1.3" fill="currentColor" stroke="none" />
    </Icone>
  );
}

export function IconeYoutube(props: IconeProps) {
  return (
    <Icone {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.5 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </Icone>
  );
}

export function IconeLinkedin(props: IconeProps) {
  return (
    <Icone {...props}>
      <path d="M22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0ZM7.1 20.5H3.6V9h3.5v11.5ZM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1Zm15.2 13.1h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3Z" />
    </Icone>
  );
}

export function IconeTelefone(props: IconeProps) {
  return (
    <Icone {...props}>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
    </Icone>
  );
}

export function IconeEmail(props: IconeProps) {
  return (
    <Icone {...props}>
      <path d="M4 4h16a2 2 0 0 1 2 2v.5l-10 6.2L2 6.5V6c0-1.1.9-2 2-2Zm-2 4.9V18c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8.9l-10 6.2L2 8.9Z" />
    </Icone>
  );
}

export function IconeRelogio(props: IconeProps) {
  return (
    <Icone {...props}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm3.3 14.7L11 12.4V6h2v5.6l3.7 3.7-1.4 1.4Z" />
    </Icone>
  );
}

export function IconeLocal(props: IconeProps) {
  return (
    <Icone {...props}>
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </Icone>
  );
}

export function IconePlay(props: IconeProps) {
  return (
    <Icone {...props}>
      <path d="M7 4v16l13-8L7 4Z" />
    </Icone>
  );
}

export function IconePausa(props: IconeProps) {
  return (
    <Icone {...props}>
      <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
    </Icone>
  );
}

export function IconeSeta(props: IconeProps) {
  return (
    <IconeTraco {...props}>
      <path d="m9 5 7 7-7 7" />
    </IconeTraco>
  );
}

export function IconeMenu(props: IconeProps) {
  return (
    <IconeTraco {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </IconeTraco>
  );
}

export function IconeFechar(props: IconeProps) {
  return (
    <IconeTraco {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
    </IconeTraco>
  );
}
