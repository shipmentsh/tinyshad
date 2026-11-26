import { Container } from "../ui/container";
import { Heading } from "../ui/heading";
import { Section } from "../ui/section";
import { Stack } from "../ui/stack";
import { Toaster } from "../ui/toast";
import { Chat } from "./chat";
import { Content } from "./content";
import { Forms } from "./forms";
import { Popups } from "./popups";

export function App() {
  return (
    <Toaster>
      <main>
        <Section>
          <Container>
            <Stack gap="lg">
              <Heading>tinyshad</Heading>
              <Content />
              <Forms />
              <Popups />
              <Chat />
            </Stack>
          </Container>
        </Section>
      </main>
    </Toaster>
  );
}
