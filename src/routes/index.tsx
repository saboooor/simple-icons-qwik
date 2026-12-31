import { component$ } from '@qwik.dev/core';
import SiSimpleicons from '../components/icons/SiSimpleicons.qwik.js';

export default component$(() => {
  return (
    <>
      <h1>Simple Icons</h1>
      <SiSimpleicons size={56} role="img" />
    </>
  );
});
