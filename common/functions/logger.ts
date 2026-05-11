import { Logger } from '@nestjs/common';

interface IColors {
  readonly YELLOW: string;
  readonly GREEN: string;
}

const COLORS: IColors = {
  YELLOW: '\x1b[33m',
  GREEN: '\x1b[32m',
};

const LOGGER: Logger = new Logger();

export const LOG: (value: string, data?: unknown) => void = (
  value: string,
  data?: unknown,
) => {
  const match = value.match(/\[(.*?)\]/);

  let formatted = value;

  if (match) {
    formatted = value.replace(match[0], `${COLORS.YELLOW}${match[0]}`);

    const idxAfter = formatted.indexOf(match[0]) + match[0].length;

    formatted =
      formatted.slice(0, idxAfter) + COLORS.GREEN + formatted.slice(idxAfter);
  }

  if (data) {
    formatted = `${formatted}: `;
  }

  LOGGER.log(formatted);

  if (data) {
    console.log(data);
  }
};
